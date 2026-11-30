import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/polityka-prywatnosci")({
  head: () => ({
    meta: [
      { title: "Polityka Prywatności | Rynek Okien" },
      { name: "description", content: "Jak przetwarzamy Twoje dane osobowe." },
      { property: "og:title", content: "Polityka Prywatności | Rynek Okien" },
      { property: "og:description", content: "Jak przetwarzamy Twoje dane osobowe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Polityka Prywatności" description="Jak przetwarzamy Twoje dane osobowe." />,
});
