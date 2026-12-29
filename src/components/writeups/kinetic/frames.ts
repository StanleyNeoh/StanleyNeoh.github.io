import type { Collection, Frame } from "./gallery";

export function frame(title: string, file: string, alt: string, caption: string): Frame {
  return { title, src: `/kinetic-overcharge/field-kit/${file}.webp`, alt, caption };
}

export const nightShift: Collection = {
  name: "Night Shift · V2",
  frames: [
    frame("Takeoff", "night-shift-takeoff",
      "A first-person view above Neon District with two rings lined up ahead of the pilot.",
      "0.30 s · I’ve jumped off the rooftop and hit the boost. The yellow ring is the next gate. I can already see the blue one beyond it."),
    frame("Glide", "night-shift-gate",
      "The next ring frames the entrance to Luna Cinema. The HUD reads 34 m/s and 100 HP.",
      "1.47 s · I’ve cleared the first gate. The next one is 31 metres away, right at the entrance to the cinema."),
    frame("Boost", "night-shift-boost",
      "The cinema fills the screen. The pilot is gliding at 53 m/s with 90 HP.",
      "1.80 s · After another boost I’m up from 34 to 53 m/s. The health counter in the bottom left has dropped from 100 to 90."),
    frame("Tunnel", "night-shift-tunnel",
      "Inside the purple tunnel, the third yellow ring runs off the top of the screen.",
      "2.50 s · Two gates down. I’ve come in low for the third and I’m still doing 56 m/s."),
  ],
};

export const pilotDesigns: Collection = {
  name: "Pilot designs",
  frames: [
    frame("Studio", "pilots-studio",
      "Concept art of Hacker in a long white coat, Operator in heavy armour and Rogue in a red jacket.",
      "First concept. From left to right, Hacker, Operator and Rogue. Even with the three standing still, the width of Operator’s shoulders gives him away."),
    frame("First rig", "pilots-flight",
      "The first three 3D models in the same order, with angular faces and blocky boots.",
      "First 3D models. Compare the shape of Hacker’s coat and the stripes across Operator’s chest with the drawing."),
    frame("Ink", "pilots-ink",
      "A low-angle illustration of all three pilots with thick black outlines against a turquoise sky.",
      "Second concept. The heavier lines and sharper shadows carried through to the artwork on the V2 title screen."),
    frame("V2 models", "pilots-models",
      "The three V2 models facing forward, with outlined armour, painted shadows and folded wings.",
      "V2 models. With everyone facing forward again, compare the pilot silhouettes with the first rig."),
  ],
};
