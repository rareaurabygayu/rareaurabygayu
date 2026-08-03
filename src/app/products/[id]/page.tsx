import { getProducts } from "@/lib/getProducts";
import ProductClient from "./ProductClient";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

// Static details/descriptions — only used as fallback for content not stored in DB
const STATIC_DETAILS: Record<string, { description: string; details: string[]; images: string[] }> = {
  "1": {
    description: "A timeless piece that adds elegance to any outfit. Handcrafted with precision, featuring lustrous freshwater pearls strung on a delicate 18K gold-plated chain.",
    details: ["Material: Freshwater Pearls", "Length: 18 inches", "Clasp: Gold-plated 925 Silver", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-necklace.png", "/drop-earrings.png"],
  },
  "2": {
    description: "Delicate drop earrings featuring hand-picked pearls that catch the light beautifully. Perfect for both everyday wear and special occasions.",
    details: ["Material: Freshwater Pearls", "Drop length: 3.5 cm", "Closure: Push-back", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/drop-earrings.png", "/pearl-necklace.png"],
  },
  "3": {
    description: "A vintage-inspired bracelet with a row of perfectly matched pearls. Adjustable to fit all wrist sizes comfortably.",
    details: ["Material: Freshwater Pearls", "Adjustable: 6–8 inches", "Clasp: Lobster claw", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-bracelet.png", "/kundan-set.png"],
  },
  "4": {
    description: "An opulent Kundan jewellery set featuring intricate goldwork and semi-precious stones. Includes necklace, earrings, and maang tikka.",
    details: ["Includes: Necklace, Earrings & Maang Tikka", "Material: Kundan with Gold Plating", "Stones: Semi-precious", "Hypoallergenic & Nickel-free"],
    images: ["/kundan-set.png", "/pearl-necklace.png"],
  },
  "5": {
    description: "A minimalist beaded necklace with tiny 18K gold-plated beads. Stackable and perfect for layering looks.",
    details: ["Material: 18K Gold Plated Brass", "Length: 16 inches", "Clasp: Spring ring", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-necklace.png", "/pearl-bracelet.png"],
  },
  "6": {
    description: "A sleek, everyday gold chain that pairs beautifully with any pendant or worn alone as a subtle statement.",
    details: ["Material: 18K Gold Plated Brass", "Length: 20 inches", "Width: 2mm", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/pearl-bracelet.png", "/drop-earrings.png"],
  },
  "7": {
    description: "An adorable adjustable ring featuring a delicate golden heart. One size fits all — adjustable band for a perfect fit.",
    details: ["Material: 18K Gold Plated Brass", "Size: Adjustable (US 5–8)", "Width: 2mm", "Hypoallergenic & Nickel-free"],
    images: ["/drop-earrings.png", "/kundan-set.png"],
  },
  "8": {
    description: "Ocean-inspired pearl drop earrings with a subtle iridescent lustre. Lightweight and comfortable for all-day wear.",
    details: ["Material: Freshwater Pearls", "Drop length: 4 cm", "Closure: Push-back", "Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
    images: ["/drop-earrings.png", "/pearl-necklace.png"],
  },
};

const DEFAULT_STATIC = {
  description: "A beautiful piece from our exclusive collection.",
  details: ["Hypoallergenic & Nickel-free", "Anti-tarnish coated"],
  images: ["/placeholder.png"],
};

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const allProducts = await getProducts();
  
  // Find product by UUID or legacy numeric ID
  const found = allProducts.find((p) => String(p.id) === String(id)) 
    ?? allProducts[Number(id) - 1];

  if (!found) {
    notFound();
  }

  const staticDetails = STATIC_DETAILS[id] ?? STATIC_DETAILS[String(allProducts.indexOf(found) + 1)] ?? DEFAULT_STATIC;
  const dbImage = found.imageUrl && found.imageUrl !== "" ? found.imageUrl : null;
  
  let dbImages: string[] = [];
  if (found.images) {
    try { dbImages = JSON.parse(found.images); } catch(e){}
  }
  if (dbImages.length === 0 && dbImage) {
    dbImages = [dbImage];
  }

  const finalImages = dbImages.length > 0 ? dbImages : staticDetails.images;

  const initialProduct = {
    id: String(found.id),
    title: found.name,
    price: `₹${Number(found.price).toLocaleString("en-IN")}`,
    priceNum: Number(found.price),
    category: found.category,
    description: staticDetails.description,
    details: staticDetails.details,
    images: finalImages,
  };

  return <ProductClient initialProduct={initialProduct} />;
}
