import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HubPage } from "@/components/hub/HubPage";
import { calculatorHref, COUNTS, SIDES } from "@/lib/calculators/data";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/sell-side", {
  title: "Sell-side KPI calculators: RPM, eCPM, fill rate and more",
  description: `${COUNTS.sellSide} free KPI calculators for publishers and monetization teams.`,
});

export default function SellSideHub() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/sell-side",
          name: "Sell-side KPI calculators: RPM, eCPM, fill rate and more",
          description: `${COUNTS.sellSide} free KPI calculators for publishers and monetization teams.`,
          type: "CollectionPage",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Free tools", path: "/tools" },
            { name: "Sell-side calculators", path: "/sell-side" },
          ],
          items: SIDES.sell.calculators.map((c) => ({
            name: `${c.name} calculator`,
            path: calculatorHref("sell", c.id),
          })),
        })}
      />
      <HubPage side="sell" />
    </>
  );
}
