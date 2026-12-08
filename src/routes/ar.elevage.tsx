import { createFileRoute } from "@tanstack/react-router";

import { FarmPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/elevage")({
  head: () => pageHead("farm", "ar"),
  component: FarmPage,
});
