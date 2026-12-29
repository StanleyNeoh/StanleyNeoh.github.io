import { Screenshots } from "./screenshots";

// Both screenshots were taken in the live planner at the same map position.
const routes = [
  { file: "connectors", label: "Default weights", distance: "17.8 km", share: "98.7%" },
  { file: "distance", label: "Equal weights", distance: "11.7 km", share: "3.9%" },
] as const;

export function AlwaysPCN() {
  return (
    <Screenshots name="AlwaysPCN route comparison" captures={routes.map(({ file, label, distance, share }) => ({
      path: `/alwayspcn/${file}.webp`,
      width: 2560,
      height: 1600,
      label,
      detail: `${distance} · ${share} PCN`,
      alt: `AlwaysPCN with ${label.toLowerCase()} from MacRitchie to Punggol. ${distance}, ${share} PCN.`,
      caption: <>Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></>,
    }))} />
  );
}
