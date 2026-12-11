import { Suspense } from "react";
import { FacultyDetailClient } from "@/components/faculty/FacultyDetailClient";
import { LoadingState } from "@/components/ui/LoadingState";

export default function FacultyDetailPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <FacultyDetailClient />
    </Suspense>
  );
}
