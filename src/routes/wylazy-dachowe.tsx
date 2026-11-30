import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/wylazy-dachowe")({
  head: () => ({
    meta: [
      { title: "Wyłazy Dachowe | Rynek Okien" },
      { name: "description", content: "Wyłazy dachowe do budynków mieszkalnych i gospodarczych." },
      { property: "og:title", content: "Wyłazy Dachowe | Rynek Okien" },
      { property: "og:description", content: "Wyłazy dachowe do budynków mieszkalnych i gospodarczych." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Wyłazy Dachowe" description="Wyłazy dachowe do budynków mieszkalnych i gospodarczych." />,
});
