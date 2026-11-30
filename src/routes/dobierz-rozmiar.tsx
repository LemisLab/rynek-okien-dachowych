import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/dobierz-rozmiar")({
  head: () => ({
    meta: [
      { title: "Dobierz Rozmiar | Rynek Okien" },
      { name: "description", content: "Jak zmierzyć i dobrać odpowiedni rozmiar okna lub rolety." },
      { property: "og:title", content: "Dobierz Rozmiar | Rynek Okien" },
      { property: "og:description", content: "Jak zmierzyć i dobrać odpowiedni rozmiar okna lub rolety." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Dobierz Rozmiar" description="Jak zmierzyć i dobrać odpowiedni rozmiar okna lub rolety." />,
});
