import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/odstapienie")({
  head: () => ({
    meta: [
      { title: "Prawo odstąpienia | Rynek Okien" },
      { name: "description", content: "Jak odstąpić od umowy i zwrócić produkt." },
      { property: "og:title", content: "Prawo odstąpienia | Rynek Okien" },
      { property: "og:description", content: "Jak odstąpić od umowy i zwrócić produkt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Prawo odstąpienia" description="Jak odstąpić od umowy i zwrócić produkt." />,
});
