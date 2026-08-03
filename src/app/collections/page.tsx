import { getProducts, mapProduct } from '@/lib/getProducts';
import CollectionsClient from './CollectionsClient';

export const dynamic = 'force-dynamic';

export default async function CollectionsPage() {
  const rows = await getProducts();
  const products = rows.map(mapProduct);
  return <CollectionsClient initialProducts={products} />;
}
