import { getDivisionsContent } from "@/lib/content";
import { DivisionDetailClient } from "@/components/divisions/DivisionDetailClient";

export async function generateStaticParams() {
  const { items } = await getDivisionsContent();
  return items.map((div) => ({
    id: div.id,
  }));
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DivisionDetailClient id={id} />;
}
