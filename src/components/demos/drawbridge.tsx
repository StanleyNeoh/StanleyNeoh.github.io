import { Screenshots } from "./screenshots";

export function Drawbridge() {
  return (
    <Screenshots name="Drawbridge desktop app" initial={2} captures={[
      {
        label: "Passage",
        path: "/drawbridge/select.webp",
        width: 2280, height: 1476,
        alt: "A sentence highlighted in Forest networks.pdf with options to add a Markdown document or ask for an explanation.",
        caption: "Select a sentence in the PDF to start a note or ask a question.",
      },
      {
        label: "Region",
        path: "/drawbridge/region.webp",
        width: 2280, height: 1476,
        alt: "A rectangle around one tree and its roots, with options to add a note, ask a question or recognise text.",
        caption: "For a diagram or a scanned page, draw a box around the part you’re interested in.",
      },
      {
        label: "Chat",
        path: "/drawbridge/conversation.webp",
        width: 2720, height: 1760,
        alt: "Drawbridge showing a highlighted passage in The Wood Wide Web beside the question “What does this connection tell us?”",
        caption: "A saved question sits beside the passage that prompted it. Jump to anchor takes me back to that sentence.",
      },
      {
        label: "Notes",
        path: "/drawbridge/markdown.webp",
        width: 2720, height: 1760,
        alt: "Field notes.md open beside the PDF. The note and Mycorrhizae are both listed under Forest networks.pdf.",
        caption: "The Markdown note and the chat both sit under the paper in the file explorer.",
      },
      {
        label: "Map",
        path: "/drawbridge/map.webp",
        width: 2720, height: 1760,
        alt: "The mind map links Forest networks to Mycorrhizae, Field notes, Soil carbon and Root systems.",
        caption: "I can follow the blue branch to the conversation or the green one to my notes.",
      },
      {
        label: "Git",
        path: "/drawbridge/terminal.webp",
        width: 1340, height: 986,
        alt: "The Forest terminal shows two local commits and a clean working tree on main.",
        caption: "The Forest terminal shows what changed. These two commits are still on this device.",
      },
    ]} />
  );
}
