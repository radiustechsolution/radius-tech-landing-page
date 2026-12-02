import type { Metadata } from "next";

import { UdukaHero } from "@/components/clients/uduka/UdukaHero";
import { Platform } from "@/components/clients/uduka/Platform";

/* A private page for one client: kept out of search engines and the sitemap. */
export const metadata: Metadata = {
  title: "The Uduka Platform",
  description:
    "Upay, Upay for Business and Upay for Merchants: the fintech platform Radius Tech Solutions is building for Huomah Uduka.",
  robots: { index: false, follow: false, nocache: true },
};

export default function UdukaPage() {
  return (
    <>
      <UdukaHero />
      <Platform />
    </>
  );
}
