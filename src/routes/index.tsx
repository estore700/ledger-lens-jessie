import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/landing/landing-page";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "iBia | Beyond Accounting. Beyond Ordinary Bookkeeping." },
      {
        name: "description",
        content:
          "One integrated platform bringing intelligent accounting, business intelligence and professional audit capabilities together.",
      },
      { property: "og:title", content: "iBia | Beyond Accounting. Beyond Ordinary Bookkeeping." },
      {
        property: "og:description",
        content:
          "One integrated platform bringing intelligent accounting, business intelligence and professional audit capabilities together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
