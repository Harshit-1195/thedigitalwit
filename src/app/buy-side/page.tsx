import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HubPage } from "@/components/hub/HubPage";
import { calculatorHref, COUNTS, SIDES } from "@/lib/calculators/data";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/buy-side", {
  title: "Buy-side KPI calculators: CPM, CPC, CPA, ROAS and more",
  description: `${COUNTS.buySide} free KPI calculators for media buyers across ${COUNTS.buyVerticals} verticals.`,
});

export default function BuySideHub() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/buy-side",
          name: "Buy-side KPI calculators: CPM, CPC, CPA, ROAS and more",
          description: `${COUNTS.buySide} free KPI calculators for media buyers across ${COUNTS.buyVerticals} verticals.`,
          type: "CollectionPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Free tools", path: "/tools" },
            { name: "Buy-side calculators", path: "/buy-side" },
          ],
          items: SIDES.buy.calculators.map((c) => ({
            name: `${c.name} calculator`,
            path: calculatorHref("buy", c.id),
          })),
        })}
      />
      <HubPage side="buy" />
    </>
  );
}
