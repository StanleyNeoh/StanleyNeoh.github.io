import { PhoneScreens } from "@/components/demos/phone-screens";

const screens = [
  {
    name: "Road penalties",
    file: "/alwayspcn/penalties.webp",
    alt: "The six default weights range from 0.50 for park connectors to 3.00 for footpaths.",
  },
  {
    name: "Navigation",
    file: "/alwayspcn/navigation.webp",
    alt: "A simulated position near Gardens by the Bay with a left turn in 185 metres and 12.1 km remaining.",
  },
] as const;

export function PhoneRoutes() {
  return (
    <figure className="story-figure photo">
      <PhoneScreens title="AlwaysPCN on a phone" screens={screens} width={390} height={844} initial={1} />
      <figcaption>Planning and navigation in a phone browser. The turn at Gardens by the Bay uses a simulated location.</figcaption>
    </figure>
  );
}
