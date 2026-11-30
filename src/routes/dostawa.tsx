import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/dostawa")({
  head: () => ({
    meta: [
      { title: "Cennik i czas dostawy | Rynek Okien" },
      { name: "description", content: "Koszty i terminy bezpiecznej dostawy paletowej." },
      { property: "og:title", content: "Cennik i czas dostawy | Rynek Okien" },
      { property: "og:description", content: "Koszty i terminy bezpiecznej dostawy paletowej." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Cennik i czas dostawy" description="Koszty i terminy bezpiecznej dostawy paletowej." />,
});
