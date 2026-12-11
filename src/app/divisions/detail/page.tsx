import { Suspense } from "react";
import { DivisionDetailClient } from "@/components/divisions/DivisionDetailClient";
import { LoadingState } from "@/components/ui/LoadingState";

export default function DivisionDetailPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <DivisionDetailClient />
    </Suspense>
  );
}
