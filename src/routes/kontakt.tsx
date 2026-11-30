import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt i Infolinia | Rynek Okien" },
      { name: "description", content: "Zadzwoń: +48 123 456 789 lub napisz: sklep@rynekokien.pl." },
      { property: "og:title", content: "Kontakt i Infolinia | Rynek Okien" },
      { property: "og:description", content: "Zadzwoń: +48 123 456 789 lub napisz: sklep@rynekokien.pl." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Kontakt i Infolinia" description="Zadzwoń: +48 123 456 789 lub napisz: sklep@rynekokien.pl." />,
});
