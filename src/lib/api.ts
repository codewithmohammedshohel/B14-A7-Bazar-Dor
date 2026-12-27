export type MarketPrice = {
  market: string;
  division: string;
  min: number;
  max: number;
};

export type Product = {
  id: number;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon: string;
  unit: string;
  image: string;
  today: number;
  yesterday: number;
  lastWeek: number;
  lastMonth: number;
  change: {
    dir: "up" | "down" | "flat";
    pct: number;
  };
  markets: MarketPrice[];
};

export type Category = {
  id: string;
  slug: string;
  nameBn: string;
  icon: string;
};

const BASE = "https://openapi.programming-hero.com/api/bazardor";

async function safeFetch<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getProducts(): Promise<Product[]> {
  return safeFetch<Product[]>(`${BASE}/products`, []);
}

export async function getProductByIdOrSlug(idOrSlug: string): Promise<Product | null> {
  // API supports /products/:id. We'll also support slug by fetching all and matching.
  // Try numeric id first
  if (/^\d+$/.test(idOrSlug)) {
    const data = await safeFetch<Product | null>(`${BASE}/products/${idOrSlug}`, null);
    if (data && (data as Product).id) return data as Product;
  }
  const all = await getProducts();
  return all.find((p) => p.slug === idOrSlug || String(p.id) === idOrSlug) || null;
}

export async function getCategories(): Promise<Category[]> {
  return safeFetch<Category[]>(`${BASE}/categories`, []);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const data = await safeFetch<Category | null>(`${BASE}/categories/${slug}`, null);
  if (data && (data as Category).slug) return data as Category;
  const all = await getCategories();
  return all.find((c) => c.slug === slug) || null;
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  // API supports /products?category=chal
  const data = await safeFetch<Product[]>(`${BASE}/products?category=${encodeURIComponent(slug)}`, []);
  if (Array.isArray(data) && data.length > 0) return data;
  // fallback: filter from all
  const all = await getProducts();
  return all.filter((p) => p.category === slug);
}
