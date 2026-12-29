import { frame, nightShift, pilotDesigns } from "@/components/writeups/kinetic/frames";
import type { Collection } from "@/components/writeups/kinetic/gallery";
import { arenas, arenaSlug } from "@/lib/kinetic-overcharge";

export const sessions: Collection[] = [
  nightShift,
  {
    name: "Original game · V1",
    frames: [
      {
        title: "Glide",
        src: "/kinetic-overcharge/glide-v1.png",
        alt: "A pilot glides between towers towards an orange ring.",
        caption: "V1, seen from behind the pilot. The same ring shows up through the sights of all three classes.",
      },
      frame("Launcher", "v1-launcher",
        "Operator’s yellow and black rocket launcher aimed down the street.",
        "Operator carried a rocket launcher and a minigun. The launcher could fire a homing missile, just like the one we’d put together in Minecraft."),
      frame("Scope", "v1-beacon",
        "The words Beacon loaded appear in the crosshairs of Hacker’s rifle.",
        "Hacker could load a Beacon Round while looking through the scope. The orange rim of the gate is just visible at 4× magnification."),
      frame("Reload", "v1-reload",
        "Rogue’s left hand reaching across to the cylinder of a revolver.",
        "Rogue reloads one round through the side of the cylinder. The whole movement takes a fifth of a second."),
      frame("Tunnel", "v1-tunnel",
        "A dark underpass lined with cyan lights and panels marked with diagonal stripes.",
        "In the underpass, the strips of light rushing past on either side give you a sense of your speed."),
    ],
  },
  {
    name: "Practice range · V2",
    frames: [
      frame("Line-up", "v2-free-world",
        "A first-person view of Hacker, Operator and Rogue standing under a flight gate.",
        "Free World. With all three pilots side by side, you can see how much of the gate each one fills."),
      frame("Grapple", "v2-grapple",
        "A yellow target panel on a tall arch with a flight ring above it.",
        "Grapple practice. Aim for the yellow panel at the top of the arch, reel in, then let go to carry your speed through the ring."),
      frame("Missile", "v2-missile",
        "A red Missile inbound warning between two concrete pillars.",
        "On the receiving end of Operator’s missile, Hacker can use a smoke decoy to break its guidance."),
      frame("Mine", "v2-mines",
        "A mine explodes in front of the pilot holding the Demolisher.",
        "The blast from a proximity mine. Operator can wait for someone to walk over it or set it off by hand."),
    ],
  },
];

export const pilots: Collection[] = [
  pilotDesigns,
  {
    name: "Model turnarounds",
    frames: [
      frame("Hacker", "hacker", "Front, side and back of Hacker in a long white coat.",
        "Hacker’s folded wings sit between the shoulders. The two tails of the coat hang below them."),
      frame("Operator", "operator", "Operator’s heavy armour and broad, folded wing pack from three angles.",
        "The warning stripes run across Operator’s chest and reappear on the back of the folded wings."),
      frame("Rogue", "rogue", "Rogue in a short red jacket with blades folded against the back.",
        "Rogue’s shorter jacket leaves the legs clear. From the side you can see how close the wing blades sit to the spine."),
    ],
  },
  {
    name: "Team colours",
    frames: [
      frame("Folded", "pilots-teams", "Front and back views of the three pilots wearing red and blue uniforms.",
        "The two teams share the same three pilots. Look for the colours on Hacker’s sleeves, Operator’s armour and Rogue’s jacket."),
      frame("Deployed", "pilots-wings", "Rear views of all three pilots with their red and blue wings spread.",
        "Hacker on the left, Operator in the middle and Rogue on the right. The shapes of their wings are easiest to read in flight."),
    ],
  },
];

export const equipment: Collection = {
  name: "Equipment views",
  frames: [
    frame("Aim", "loadouts", "Three concept drawings of a rifle scope, rocket launcher and revolver aimed down the runway.",
      "A first-person concept sheet. The same runway is visible through Hacker’s scope, above Operator’s launcher and beyond Rogue’s revolver."),
    frame("Launcher", "launcher", "The model of Operator’s cylindrical launcher with black and yellow stripes.",
      "The V2 launcher. The hazard stripes echo those on Operator’s armour, even when all you can see is the weapon."),
    frame("Grapple", "grapple", "A three-pronged grappling hook with a blue cable and a gold spool.",
      "The grapple is shared by all three pilots. The claws open around the anchor at the front."),
    frame("Wings", "wings", "An extended pair of wings with pale panels and turquoise leading edges.",
      "The flight rig on its own. Compare the outline of the extended blades with the team colours in the pilot viewer."),
  ],
};

const courses = {
  Overcharge: ["Underpass", "a concrete tunnel beneath the salt flats", "a runway aimed at a huge ring"],
  Freefall: ["Crown Dive", "a chain of floating green islands", "waterfalls cascading from islands in the clouds"],
  "Neon District": ["Night Shift", "a flight through Luna Cinema", "purple towers linked by elevated walkways"],
  Avalanche: ["Downhill", "the blue ice at the mouth of a glacier", "a snow-covered mountain pass"],
  Orbit: ["Slingshot", "a line of orbital rings above Earth", "a road curving around a space station"],
  Reactor: ["Core Spiral", "a descent inside the containment drum", "a shaft with a column of blue light at its centre"],
  Rift: ["Broken Crossing", "a crossing between sandstone cliffs", "a bridge high above a desert canyon"],
  Undertow: ["High Tide", "a harbour crane above rough water", "an industrial platform in a storm"],
  Velocity: ["Freight Line", "a low pass over the freight yard", "a straight track lined with yellow cranes"],
  Vertigo: ["Skyline Drop", "a steep dive towards the city below", "a tower filled with glass walkways at sunset"],
} satisfies Record<typeof arenas[number], [string, string, string]>;

export const atlas: Collection[] = arenas.map((name) => {
  const id = arenaSlug(name);
  const [course, flight, art] = courses[name];
  return {
    name,
    frames: [
      frame("Study", `${id}-study`, `An early ${name} study with environment, costume and equipment sketches.`,
        `The first pass at ${name}. The pilots and their equipment were still part of each world’s design sheet.`),
      frame("Painting", `${id}-art`, `Concept art of ${art}.`,
        `The second pass at ${name} focused on the setting alone, with ${art}.`),
      {
        title: "Overview",
        src: `/kinetic-overcharge/${id}.jpg`,
        alt: `A wide view of the playable ${name} arena in Godot.`,
        caption: `${name} as it appears in V2’s arena selector. The wide shot gives you a sense of where the high ground is.`,
      },
      frame("Flight", name === "Neon District" ? "night-shift-takeoff" : `${id}-flight`,
        `A first-person view of ${flight}, with the next gate highlighted in yellow.`,
        `${course}, one of five time trials in ${name}. This run starts with ${flight}.`),
    ],
  };
});
