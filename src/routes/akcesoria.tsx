import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/akcesoria")({
  head: () => ({
    meta: [
      { title: "Akcesoria | Rynek Okien" },
      { name: "description", content: "Rolety, markizy, kołnierze i akcesoria do okien dachowych." },
      { property: "og:title", content: "Akcesoria | Rynek Okien" },
      { property: "og:description", content: "Rolety, markizy, kołnierze i akcesoria do okien dachowych." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Akcesoria" description="Rolety, markizy, kołnierze i akcesoria do okien dachowych." />,
});
