import { getProducts, mapProduct } from '@/lib/getProducts';
import ShopClient from './ShopClient';

export const dynamic = 'force-dynamic';

export default async function ShopPage() {
  const rows = await getProducts();
  const products = rows.map(mapProduct);
  return <ShopClient initialProducts={products} />;
}
