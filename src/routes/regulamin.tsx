import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/regulamin")({
  head: () => ({
    meta: [
      { title: "Regulamin sklepu | Rynek Okien" },
      { name: "description", content: "Zasady korzystania ze sklepu Rynek Okien." },
      { property: "og:title", content: "Regulamin sklepu | Rynek Okien" },
      { property: "og:description", content: "Zasady korzystania ze sklepu Rynek Okien." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Regulamin sklepu" description="Zasady korzystania ze sklepu Rynek Okien." />,
});
