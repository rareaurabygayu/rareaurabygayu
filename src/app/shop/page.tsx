import { getProducts, mapProduct } from '@/lib/getProducts';
import ShopClient from './ShopClient';

export default async function ShopPage() {
  const rows = await getProducts();
  const products = rows.map(mapProduct);
  return <ShopClient initialProducts={products} />;
}
