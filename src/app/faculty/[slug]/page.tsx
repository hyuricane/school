import { getFacultyContent } from "@/lib/content";
import { FacultyDetailClient } from "@/components/faculty/FacultyDetailClient";

export async function generateStaticParams() {
  const { items } = await getFacultyContent();
  return items.map((doc) => ({
    slug: doc.slug,
  }));
}

export default async function FacultyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <FacultyDetailClient slug={slug} />;
}
