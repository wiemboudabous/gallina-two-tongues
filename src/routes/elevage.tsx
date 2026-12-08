import { createFileRoute } from "@tanstack/react-router";

import { FarmPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/elevage")({
  head: () => pageHead("farm", "fr"),
  component: FarmPage,
});
