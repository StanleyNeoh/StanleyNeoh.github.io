import { Screenshots } from "./screenshots";

export function Drawbridge() {
  return (
    <Screenshots name="Drawbridge desktop app" initial={2} captures={[
      {
        label: "Passage",
        path: "/drawbridge/select.webp",
        width: 1650, height: 1074,
        alt: "A sentence highlighted in Forest networks.pdf with options to add a Markdown document or ask for an explanation.",
        caption: "Select a sentence in the PDF to start a note or ask a question.",
      },
      {
        label: "Region",
        path: "/drawbridge/region.webp",
        width: 1650, height: 1074,
        alt: "A selection rectangle around the illustration of trees and their roots in the PDF.",
        caption: "For a diagram or a scanned page, draw a box around the part you’re interested in.",
      },
      {
        label: "Chat",
        path: "/drawbridge/conversation.webp",
        width: 2160, height: 1149,
        alt: "Drawbridge showing a highlighted passage in The Wood Wide Web beside the question “What does this connection tell us?”",
        caption: "A question beside the passage that prompted it. This example uses Drawbridge’s offline mock provider.",
      },
      {
        label: "Notes",
        path: "/drawbridge/markdown.webp",
        width: 2160, height: 1149,
        alt: "Field notes.md open beside the conversation. Both branches appear under Forest networks.pdf in the explorer.",
        caption: "The Markdown note and the chat both sit under the paper in the file explorer.",
      },
    ]} />
  );
}
