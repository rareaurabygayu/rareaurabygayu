import db from "./prisma";

export type ProductRow = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string | null;
  images: string | null;
};

/**
 * Fetches all products directly from the DB (server-side only).
 * Use this in Server Components to avoid the client-side fetch flash.
 */
export async function getProducts(): Promise<ProductRow[]> {
  try {
    const result = await db.execute("SELECT * FROM Product WHERE stock > 0 ORDER BY createdAt DESC");
    return result.rows as unknown as ProductRow[];
  } catch (error) {
    console.error("getProducts failed:", error);
    return [];
  }
}

/**
 * Maps a raw DB product row to a display-ready shape.
 */
export function mapProduct(p: ProductRow) {
  let images: string[] = [];
  if (p.images) {
    try { images = JSON.parse(p.images); } catch (_) {}
  }
  if (images.length === 0 && p.imageUrl) images = [p.imageUrl];

  return {
    id: p.id,
    title: p.name,
    price: `₹${Number(p.price).toLocaleString("en-IN")}`,
    priceNum: Number(p.price),
    image: images[0] || "/placeholder.png",
    images,
    category: p.category,
    stock: p.stock,
  };
}

/**
 * Fetches site images (hero, featured slots) from the DB (server-side only).
 */
export async function getSiteImages(): Promise<Record<string, string>> {
  try {
    const result = await db.execute("SELECT key, url FROM SiteImage");
    const map: Record<string, string> = {};
    for (const row of result.rows as any[]) {
      map[row.key] = row.url;
    }
    return map;
  } catch (error) {
    console.error("getSiteImages failed:", error);
    return {};
  }
}

