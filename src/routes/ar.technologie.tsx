import { createFileRoute } from "@tanstack/react-router";

import { TechPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/technologie")({
  head: () => pageHead("tech", "ar"),
  component: TechPage,
});
