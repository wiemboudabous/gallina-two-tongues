import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/pages/pages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/produits")({
  head: () => pageHead("products", "fr"),
  component: ProductsPage,
});
