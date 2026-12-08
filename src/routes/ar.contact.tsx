import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ar/contact")({
  head: () => pageHead("contact", "ar"),
  component: ContactPage,
});
