import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/okna-dachowe")({
  head: () => ({
    meta: [
      { title: "Okna Dachowe | Rynek Okien" },
      { name: "description", content: "Pełna oferta okien dachowych FAKRO, RoofLITE i Dobroplast." },
      { property: "og:title", content: "Okna Dachowe | Rynek Okien" },
      { property: "og:description", content: "Pełna oferta okien dachowych FAKRO, RoofLITE i Dobroplast." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Okna Dachowe" description="Pełna oferta okien dachowych FAKRO, RoofLITE i Dobroplast." />,
});
