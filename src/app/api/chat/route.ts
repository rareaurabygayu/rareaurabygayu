import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerMsg = message.toLowerCase();

    // Fetch live products from DB for dynamic responses
    let products: any[] = [];
    try {
      const result = await db.execute("SELECT * FROM Product ORDER BY createdAt DESC");
      products = result.rows as any[];
    } catch {
      // DB unavailable — fall through to generic responses
    }

    const formatPrice = (p: number) => `₹${Number(p).toLocaleString("en-IN")}`;

    // Helper: build a product card HTML snippet
    const productCard = (p: any) => `
      <div style="min-width:140px;flex:1;background:rgba(0,0,0,0.2);padding:8px;border-radius:8px;border:1px solid rgba(212,175,55,0.3);">
        <img src="${p.imageUrl || "/placeholder.png"}" alt="${p.name}" style="width:100%;height:100px;object-fit:cover;border-radius:4px;margin-bottom:8px;" />
        <h4 style="margin:0 0 4px;color:#fff;font-size:13px;">${p.name}</h4>
        <p style="margin:0 0 8px;color:#d4af37;font-weight:bold;font-size:13px;">${formatPrice(p.price)}</p>
        <a href="/products/${p.id}" style="display:block;text-align:center;background:#d4af37;color:#1a0b2e;padding:4px;border-radius:4px;text-decoration:none;font-weight:600;font-size:12px;">View</a>
      </div>`;

    // Price range for the "price" question — computed from live DB
    const minPrice = products.length ? Math.min(...products.map(p => Number(p.price))) : 799;
    const maxPrice = products.length ? Math.max(...products.map(p => Number(p.price))) : 4999;

    let reply = "";
    let options: string[] = ["Necklaces", "Earrings", "Rings", "Best Sellers"];

    if (lowerMsg.includes("pearl") || lowerMsg.includes("necklace") || lowerMsg.includes("necklaces")) {
      const necklaces = products.filter(p => p.category?.toLowerCase().includes("necklace")).slice(0, 2);
      if (necklaces.length > 0) {
        reply = `<p>Excellent choice! Here are some stunning necklaces for you:</p>
          <div style="display:flex;gap:8px;margin-top:10px;overflow-x:auto;padding-bottom:8px;">
            ${necklaces.map(productCard).join("")}
          </div>`;
      } else {
        reply = `<p>Excellent choice! Our necklace collection features timeless designs crafted with premium anti-tarnish materials. <a href="/collections" style="color:#d4af37;">Browse all necklaces →</a></p>`;
      }
      options = ["Earrings", "Rings", "Best Sellers", "Help me choose"];

    } else if (lowerMsg.includes("earring") || lowerMsg.includes("earrings")) {
      const earrings = products.filter(p => p.category?.toLowerCase().includes("earring")).slice(0, 1);
      if (earrings.length > 0) {
        reply = `<p>Our earrings are crafted to make a statement. Here's our best seller:</p>
          <div style="display:flex;gap:8px;margin-top:10px;">
            ${earrings.map(productCard).join("")}
          </div>`;
      } else {
        reply = `<p>Our earring collection has beautiful drop, stud and hoop designs. <a href="/collections" style="color:#d4af37;">Explore earrings →</a></p>`;
      }
      options = ["Necklaces", "Rings", "Best Sellers"];

    } else if (lowerMsg.includes("ring") || lowerMsg.includes("rings") || lowerMsg.includes("set") || lowerMsg.includes("kundan") || lowerMsg.includes("best sellers")) {
      const featured = products.slice(0, 1);
      if (featured.length > 0) {
        reply = `<p>Looking for something royal? Here's one of our top picks:</p>
          <div style="display:flex;gap:8px;margin-top:10px;">
            ${featured.map(productCard).join("")}
          </div>`;
      } else {
        reply = `<p>Our value sets and kundan collections are perfect for special occasions. <a href="/collections" style="color:#d4af37;">Browse collections →</a></p>`;
      }
      options = ["Necklaces", "Earrings", "All Categories"];

    } else if (lowerMsg.includes("gift")) {
      reply = `<p>Jewelry is the ultimate gift! 🎁 Do you have a specific budget in mind?</p>`;
      options = [`Under ${formatPrice(minPrice + 201)}`, `${formatPrice(minPrice + 201)} - ${formatPrice(Math.round(maxPrice / 2))}`, "Premium Gifts"];

    } else if (lowerMsg.includes("price") || lowerMsg.includes("cost") || lowerMsg.includes("cheap")) {
      reply = `<p>Our premium anti-tarnish jewelry is surprisingly affordable! Prices range from <b>${formatPrice(minPrice)}</b> for everyday essentials up to <b>${formatPrice(maxPrice)}</b> for our royal sets. How much are you looking to spend today?</p>`;
      options = [`Under ${formatPrice(1000)}`, `${formatPrice(1000)} - ${formatPrice(3000)}`, "Premium Pieces", "Best Sellers"];

    } else if (lowerMsg.includes("hi") || lowerMsg.includes("hello") || lowerMsg.includes("hey") || lowerMsg.includes("menu")) {
      reply = `<p>Hello! I am Aura, your personal styling assistant. 💎 What kind of jewelry are you searching for today?</p>`;
      options = ["Necklaces", "Earrings", "Rings", "Best Sellers"];

    } else {
      reply = `<p>That sounds wonderful! Feel free to browse our main categories or see our best sellers.</p>`;
      options = ["Necklaces", "Earrings", "Rings", "Best Sellers"];
    }

    return NextResponse.json({ reply, options });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 });
  }
}
