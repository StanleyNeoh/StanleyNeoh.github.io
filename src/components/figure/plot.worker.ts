import { createRenderer, type ViewState } from "./renderer";

let scene: ReturnType<typeof createRenderer> | undefined;

self.onmessage = ({ data }: MessageEvent<{ canvas?: OffscreenCanvas; state: ViewState }>) => {
  if (data.canvas) {
    scene = createRenderer(data.canvas, data.state);
    self.postMessage(scene.backend);
  } else {
    scene?.update(data.state);
  }
};
