import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/PlaceholderPage";

export const Route = createFileRoute("/reklamacje")({
  head: () => ({
    meta: [
      { title: "Zgłoszenie uszkodzenia u kuriera | Rynek Okien" },
      { name: "description", content: "Jak zgłosić uszkodzenie przesyłki w transporcie." },
      { property: "og:title", content: "Zgłoszenie uszkodzenia u kuriera | Rynek Okien" },
      { property: "og:description", content: "Jak zgłosić uszkodzenie przesyłki w transporcie." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PlaceholderPage title="Zgłoszenie uszkodzenia u kuriera" description="Jak zgłosić uszkodzenie przesyłki w transporcie." />,
});
