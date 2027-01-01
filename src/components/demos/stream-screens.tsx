import { PhoneScreens } from "./phone-screens";

const screens = [
  {
    name: "Streams",
    file: "/stream-to-print/streams.png",
    alt: "The Streams tab invites the seller to sign in with Facebook to manage live streams and print matching comments.",
  },
  {
    name: "Printer",
    file: "/stream-to-print/printer.png",
    alt: "The Printer tab shows scanning for a Phomemo M110, 30 × 20 mm stickers, a label preview, test printing and print filters.",
  },
] as const;

export function StreamScreens() {
  return <PhoneScreens title="StreamToPrint on iPhone" screens={screens} width={921} height={2000} initial={1} />;
}
