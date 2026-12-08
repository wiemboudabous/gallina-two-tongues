import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { pageKeys, routes } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";
import { routeTree } from "@/routeTree.gen";

describe("GALLINA site rules", () => {
  it("sends WhatsApp requests to GALLINA's number with the message prefilled", () => {
    expect(whatsappLink("Bonjour GALLINA")).toBe("https://wa.me/21620209345?text=Bonjour%20GALLINA");
  });

  it("has every page in French and in Arabic", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const key of pageKeys) {
      for (const path of [routes[key].fr, routes[key].ar]) {
        expect(router.matchRoutes(path).at(-1)?.routeId, path).not.toBe(rootRouteId);
      }
    }
  });
});
