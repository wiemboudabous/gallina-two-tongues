import { createFileRoute } from "@tanstack/react-router";

import { TechPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/technologie")({
  head: () => pageHead("tech", "fr"),
  component: TechPage,
});
