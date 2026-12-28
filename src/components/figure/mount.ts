import type { createRenderer, ViewState } from "./renderer";

export function mountFigure(host: HTMLDivElement) {
  const state: ViewState = {
    width: host.clientWidth,
    height: host.clientHeight,
    index: 0,
    dark: document.documentElement.dataset.theme === "dark",
    running: false,
    pitch: 0,
    yaw: 0,
    resetId: 0,
  };

  let worker: Worker | undefined;
  let local: ReturnType<typeof createRenderer> | undefined;
  let destroyed = false;
  let dragging = false;
  let paused = true;
  let visible = true;
  let frame = 0;
  let transferFrame = 0;

  function send() {
    frame = 0;
    state.running = !paused && !dragging && visible && !document.hidden;
    if (worker) worker.postMessage({ state });
    else local?.update({ ...state });
  }

  function invalidate() {
    if (!frame && !destroyed) frame = requestAnimationFrame(send);
  }

  function attach(canvas: HTMLCanvasElement) {
    canvas.setAttribute("aria-hidden", "true");
    host.replaceChildren(canvas);
  }

  // A worker can finish before the browser presents its first frame. The
  // placeholder canvas takes on the real dimensions when the bitmap arrives.
  function revealWhenPainted(canvas: HTMLCanvasElement) {
    const start = performance.now();
    function check() {
      if (destroyed || !worker) return;
      if (canvas.width > 1) host.dataset.ready = "true";
      else if (performance.now() - start > 2500) void startLocal();
      else transferFrame = requestAnimationFrame(check);
    }
    transferFrame = requestAnimationFrame(check);
  }

  // A transferred canvas cannot be reused on the main thread.
  async function startLocal(canvas = document.createElement("canvas")) {
    cancelAnimationFrame(transferFrame);
    worker?.terminate();
    worker = undefined;
    const { createRenderer } = await import("./renderer");
    if (destroyed) return;
    local = createRenderer(canvas, { ...state });
    attach(canvas);
    host.dataset.ready = "true";
  }

  function start() {
    const canvas = document.createElement("canvas");
    if (typeof Worker !== "undefined" && canvas.transferControlToOffscreen) {
      try {
        worker = new Worker(new URL("./plot.worker.ts", import.meta.url));
        canvas.width = canvas.height = 1;
        attach(canvas);
        worker.onmessage = ({ data }) => {
          // Some browsers expose WebGL on the page but only 2D in a worker.
          // Keep software rendering off the main thread when both lack WebGL.
          if (data === "software") {
            const screen = document.createElement("canvas");
            if (screen.getContext("webgl2", { depth: false })) {
              void startLocal(screen);
              return;
            }
          }
          revealWhenPainted(canvas);
        };
        worker.onerror = () => void startLocal();
        const surface = canvas.transferControlToOffscreen();
        worker.postMessage({ canvas: surface, state }, [surface]);
        return;
      } catch {
        // Embedded browsers can forbid workers even when the API is present.
      }
    }
    void startLocal();
  }

  const size = new ResizeObserver(() => {
    if (!host.clientWidth || !host.clientHeight) return;
    state.width = host.clientWidth;
    state.height = host.clientHeight;
    invalidate();
  });
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    invalidate();
  });
  const theme = new MutationObserver(() => {
    state.dark = document.documentElement.dataset.theme === "dark";
    invalidate();
  });
  size.observe(host);
  viewport.observe(host);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.addEventListener("visibilitychange", send);
  start();

  function reset() {
    state.pitch = state.yaw = 0;
    state.resetId++;
    invalidate();
  }

  return {
    change(index: number) {
      if (index === state.index) return;
      state.index = index;
      reset();
    },
    pause(next: boolean) {
      paused = next;
      invalidate();
    },
    drag(active: boolean) {
      dragging = active;
      invalidate();
    },
    rotate(dx: number, dy: number) {
      state.yaw += dx;
      state.pitch += dy;
      invalidate();
    },
    reset,
    dispose() {
      destroyed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(transferFrame);
      document.removeEventListener("visibilitychange", send);
      size.disconnect();
      viewport.disconnect();
      theme.disconnect();
      worker?.terminate();
      local?.dispose();
      host.replaceChildren();
      delete host.dataset.ready;
    },
  };
}
