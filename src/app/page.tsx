import { getProducts, getSiteImages, mapProduct } from '@/lib/getProducts';
import HomeClient from './HomeClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [rows, siteImages] = await Promise.all([
    getProducts(),
    getSiteImages(),
  ]);

  const allProducts = rows.map(mapProduct);
  const heroImage = siteImages['hero_main'] || '/kundan-set.png';

  const featuredProducts = allProducts.slice(0, 8).map((p, i) => {
    const key = `featured_${i + 1}`;
    const image = p.image !== '/placeholder.png'
      ? p.image
      : (siteImages[key] || '/placeholder.png');
    return { id: p.id, title: p.title, price: p.price, image, category: p.category };
  });

  return <HomeClient heroImage={heroImage} featuredProducts={featuredProducts} />;
}
