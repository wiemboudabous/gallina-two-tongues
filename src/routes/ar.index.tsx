import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/")({
  head: () => pageHead("home", "ar"),
  component: HomePage,
});
