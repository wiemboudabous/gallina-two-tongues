import { createFileRoute } from "@tanstack/react-router";

import { ProsPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/professionnels")({
  head: () => pageHead("pros", "fr"),
  component: ProsPage,
});
