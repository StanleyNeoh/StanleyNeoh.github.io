import { Screenshots } from "./screenshots";

// The first suggestion for the same two pins, captured in the live planner.
const routes = [
  { file: "connectors", label: "Default weights", distance: "16.7 km", share: "58%", minutes: 75, walk: "934 m" },
  { file: "distance", label: "Equal weights", distance: "15.1 km", share: "31%", minutes: 127, walk: "7.8 km" },
] as const;

export function AlwaysPCN() {
  return (
    <Screenshots name="AlwaysPCN route comparison" captures={routes.map(({ file, label, distance, share, minutes, walk }) => ({
      path: `/alwayspcn/${file}.webp`,
      width: 2560,
      height: 1600,
      label,
      detail: `${distance} · ${share} PCN`,
      alt: `MacRitchie to Punggol with ${label.toLowerCase()}. ${distance}, ${share} PCN. Orange dashes mark ${walk} on foot.`,
      caption: <>
        MacRitchie to Punggol · {minutes} min estimated · <span className="whitespace-nowrap">{walk} on foot</span>
        <br />
        © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>
        {" · "}<a href="https://data.gov.sg/open-data-licence">data.gov.sg</a>
      </>,
    }))} />
  );
}
