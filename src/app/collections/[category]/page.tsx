import { redirect } from "next/navigation";

export default async function CategoryRedirect({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;

  // Redirect to the collections page with the category as a pre-selected filter
  // The collections page reads the `category` search param to pre-filter results
  redirect(`/collections?category=${encodeURIComponent(category)}`);
}
