import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { DIGITAL_PRODUCTS, DigitalProduct } from '../data/agencyData';

export const SUPABASE_REGION =
  import.meta.env.VITE_SUPABASE_REGION || 'eu-west-1';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_pcY-_3XBKnlhn-9FK6y3RA_B55r30qK';

const URL_STORAGE_KEY = 'celya_supabase_url';

export function getSupabaseUrl(): string {
  const envUrl = import.meta.env.VITE_SUPABASE_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim()) {
    return envUrl.trim();
  }
  try {
    return (localStorage.getItem(URL_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function setSupabaseUrl(url: string): void {
  try {
    localStorage.setItem(URL_STORAGE_KEY, url.trim());
  } catch {
    // ignore storage errors
  }
}

export function getSupabaseClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  if (!url) return null;
  try {
    return createClient(url, SUPABASE_PUBLISHABLE_KEY, {
      global: {
        headers: {
          'x-supabase-region': SUPABASE_REGION,
        },
      },
    });
  } catch {
    return null;
  }
}

interface SupabaseProductRow {
  id: string;
  category: 'boost' | 'starter' | 'pro' | 'business';
  name_ar: string;
  name_fr: string;
  tagline_ar: string;
  tagline_fr: string;
  description_ar: string;
  description_fr: string;
  price: number;
  price_range_ar?: string | null;
  price_range_fr?: string | null;
  badge_ar?: string | null;
  badge_fr?: string | null;
  rating?: number | null;
  sales_count?: number | null;
  features_ar?: string[] | null;
  features_fr?: string[] | null;
  tech_stack?: string[] | null;
  image?: string | null;
  delivery_ar?: string | null;
  delivery_fr?: string | null;
  is_active?: boolean | null;
  sort_order?: number | null;
}

export async function fetchDynamicProducts(): Promise<{
  products: DigitalProduct[];
  synced: boolean;
}> {
  const client = getSupabaseClient();
  if (!client) {
    return { products: DIGITAL_PRODUCTS, synced: false };
  }
  try {
    const { data, error } = await client
      .from('digital_products')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return { products: DIGITAL_PRODUCTS, synced: false };
    }

    const mapped: DigitalProduct[] = (data as SupabaseProductRow[]).map((row) => {
      const priceNum = Number(row.price) || 0;
      const formattedMad = `${priceNum.toLocaleString('en-US')} د.م.`;
      const formattedDh = `${priceNum.toLocaleString('en-US').replace(/,/g, ' ')} DH`;
      return {
        id: row.id,
        category: row.category || 'boost',
        name: { ar: row.name_ar, fr: row.name_fr },
        tagline: { ar: row.tagline_ar, fr: row.tagline_fr },
        description: { ar: row.description_ar, fr: row.description_fr },
        price: priceNum,
        priceRange: {
          ar: row.price_range_ar || formattedMad,
          fr: row.price_range_fr || formattedDh,
        },
        badge:
          row.badge_ar && row.badge_fr
            ? { ar: row.badge_ar, fr: row.badge_fr }
            : undefined,
        rating: Number(row.rating) || 4.9,
        salesCount: Number(row.sales_count) || 0,
        features: {
          ar: Array.isArray(row.features_ar) ? row.features_ar : [],
          fr: Array.isArray(row.features_fr) ? row.features_fr : [],
        },
        techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
        image: row.image || '/images/pack-boost.jpg',
        deliveryTime: {
          ar: row.delivery_ar || 'تسليم فوري',
          fr: row.delivery_fr || 'Livraison rapide',
        },
      };
    });

    return { products: mapped, synced: true };
  } catch {
    return { products: DIGITAL_PRODUCTS, synced: false };
  }
}

export async function seedProductsToSupabase(
  customProducts: DigitalProduct[] = DIGITAL_PRODUCTS
): Promise<{
  ok: boolean;
  message: string;
}> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, message: 'MISSING_URL' };
  }
  try {
    const productRows = customProducts.map((p, index) => {
      const priceNum = Number(p.price) || 0;
      const formattedMad = `${priceNum.toLocaleString('en-US')} د.م.`;
      const formattedDh = `${priceNum.toLocaleString('en-US').replace(/,/g, ' ')} DH`;
      return {
        id: p.id,
        category: p.category,
        name_ar: p.name.ar,
        name_fr: p.name.fr,
        tagline_ar: p.tagline.ar,
        tagline_fr: p.tagline.fr,
        description_ar: p.description.ar,
        description_fr: p.description.fr,
        price: priceNum,
        price_range_ar: p.priceRange.ar || formattedMad,
        price_range_fr: p.priceRange.fr || formattedDh,
        badge_ar: p.badge?.ar ?? null,
        badge_fr: p.badge?.fr ?? null,
        rating: p.rating,
        sales_count: p.salesCount,
        features_ar: p.features.ar,
        features_fr: p.features.fr,
        tech_stack: p.techStack,
        image: p.image,
        delivery_ar: p.deliveryTime.ar,
        delivery_fr: p.deliveryTime.fr,
        is_active: true,
        sort_order: index + 1,
      };
    });

    const { error } = await client
      .from('digital_products')
      .upsert(productRows, { onConflict: 'id' });
    if (error) return { ok: false, message: error.message };

    return { ok: true, message: 'SEEDED' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Seed failed',
    };
  }
}

export function subscribeToProductChanges(onUpdate: () => void): () => void {
  const client = getSupabaseClient();
  if (!client) return () => {};

  const channel = client
    .channel('celya_products_realtime')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'digital_products' },
      () => onUpdate()
    )
    .subscribe();

  return () => {
    void client.removeChannel(channel);
  };
}

export async function testSupabaseConnection(urlOverride?: string): Promise<{
  ok: boolean;
  message: string;
}> {
  const url = (urlOverride ?? getSupabaseUrl()).trim();
  if (!url) {
    return { ok: false, message: 'MISSING_URL' };
  }
  try {
    const client = createClient(url, SUPABASE_PUBLISHABLE_KEY, {
      global: {
        headers: {
          'x-supabase-region': SUPABASE_REGION,
        },
      },
    });
    const { error } = await client.from('digital_products').select('id').limit(1);
    if (error && !error.message.includes('0 rows')) {
      return { ok: false, message: error.message };
    }
    return { ok: true, message: 'CONNECTED' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Connection failed',
    };
  }
}

export const SUPABASE_SQL_SCHEMA = `-- جدول المنتجات والأسعار فقط (Supabase • Region: eu-west-1)
CREATE TABLE IF NOT EXISTS digital_products (
  id text PRIMARY KEY,
  category text NOT NULL DEFAULT 'boost',
  name_ar text NOT NULL,
  name_fr text NOT NULL,
  tagline_ar text NOT NULL,
  tagline_fr text NOT NULL,
  description_ar text NOT NULL,
  description_fr text NOT NULL,
  price numeric NOT NULL,
  price_range_ar text,
  price_range_fr text,
  badge_ar text,
  badge_fr text,
  rating numeric DEFAULT 4.9,
  sales_count integer DEFAULT 0,
  features_ar jsonb DEFAULT '[]'::jsonb,
  features_fr jsonb DEFAULT '[]'::jsonb,
  tech_stack jsonb DEFAULT '[]'::jsonb,
  image text,
  delivery_ar text,
  delivery_fr text,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE digital_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read digital_products" ON digital_products FOR SELECT TO anon USING (true);
CREATE POLICY "Public upsert digital_products" ON digital_products FOR ALL TO anon USING (true) WITH CHECK (true);`;
