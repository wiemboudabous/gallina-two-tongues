import { createFileRoute } from "@tanstack/react-router";

import { QualityPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/qualite")({
  head: () => pageHead("quality", "fr"),
  component: QualityPage,
});
