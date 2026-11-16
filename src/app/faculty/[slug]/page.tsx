import { getFacultyList } from "@/lib/api";
import { FacultyDetailClient } from "@/components/faculty/FacultyDetailClient";

export async function generateStaticParams() {
  const faculty = await getFacultyList();
  return faculty.map((doc) => ({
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
