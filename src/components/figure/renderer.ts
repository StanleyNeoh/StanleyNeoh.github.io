import {
  BufferAttribute,
  Euler,
  Matrix4,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { createSurface } from "./surfaces";

const orientations = [
  { x: 0.54, y: -0.18, z: -0.43, height: 3.88 },
  { x: -0.04, y: -0.22, z: -0.25, height: 3.95 },
  { x: 0.5, y: -0.65, z: 0, height: 3.77 },
];

const pointShader = {
  vertexShader: `
    attribute float weight;
    attribute vec3 origin;
    uniform float progress;
    uniform float pointScale;
    varying float tone;
    varying float strength;
    void main() {
      vec4 view = modelViewMatrix * vec4(mix(origin, position, progress), 1.0);
      tone = smoothstep(-1.35, 1.35, view.z + 6.0);
      strength = weight * mix(0.47, 0.96, tone);
      strength *= 1.0 - 1.6 * progress * (1.0 - progress);
      gl_PointSize = pointScale * (0.84 + weight * 0.99 + 0.2 * tone);
      gl_Position = projectionMatrix * view;
    }
  `,
  fragmentShader: `
    uniform float dark;
    varying float tone;
    varying float strength;
    void main() {
      vec2 p = gl_PointCoord - 0.5;
      float ink = 1.0 - smoothstep(0.23, 0.5, length(p));
      vec3 blue = mix(vec3(0.14, 0.43, 1.0), vec3(0.01, 0.10, 0.83), tone);
      vec3 light = mix(vec3(0.16, 0.34, 1.0), vec3(0.6, 0.84, 1.0), tone);
      gl_FragColor = vec4(mix(blue, light, dark), strength * ink);
    }
  `,
};

function createPoints(index: number) {
  const geometry = createSurface(index);
  geometry.setAttribute("origin", geometry.attributes.position);
  return new Points(
    geometry,
    new ShaderMaterial({
      ...pointShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: { pointScale: { value: 1 }, dark: { value: 0 }, progress: { value: 1 } },
    }),
  );
}

// Project the same geometry in software when the browser has WebGL turned off.
function softwareRenderer(canvas: RenderCanvas) {
  const context = canvas.getContext("2d") as
    CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  const transform = new Matrix4();
  let image: ImageData;
  return (points: ReturnType<typeof createPoints>, camera: OrthographicCamera) => {
    if (!context) return;
    const { width: w, height: h } = canvas;
    if (!image || image.width !== w || image.height !== h) image = context.createImageData(w, h);
    const pixels = image.data;
    const dark = points.material.uniforms.dark.value;
    pixels.fill(0);
    points.updateMatrixWorld();
    camera.updateMatrixWorld();
    const m = transform
      .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      .multiply(points.matrixWorld).elements;
    const positions = points.geometry.attributes.position.array;
    const weights = points.geometry.attributes.weight.array;
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i],
        y = positions[i + 1],
        z = positions[i + 2];
      const u = (((m[0] * x + m[4] * y + m[8] * z + m[12] + 1) * w) / 2) | 0;
      const v = (((1 - m[1] * x - m[5] * y - m[9] * z - m[13]) * h) / 2) | 0;
      if (u < 0 || v < 0 || u >= w - 1 || v >= h - 1) continue;
      const depth = 0.5 + (m[2] * x + m[6] * y + m[10] * z) * -3;
      const offset = 4 * (v * w + u);
      const strength = weights[i / 3] * (56 + 85 * depth);
      for (let k = 0; k < 4; k++) {
        const p = offset + (k % 2) * 4 + (k >> 1) * w * 4;
        pixels[p] = dark ? 75 + 60 * depth : 60 - 55 * depth;
        pixels[p + 1] = dark ? 116 + 89 * depth : 120 - 81 * depth;
        pixels[p + 2] = dark ? 255 : 255 - 20 * depth;
        pixels[p + 3] += (1 - pixels[p + 3] / 255) * strength;
      }
    }
    context.putImageData(image, 0, 0);
  };
}

type RenderCanvas = HTMLCanvasElement | OffscreenCanvas;

export type ViewState = {
  width: number;
  height: number;
  index: number;
  dark: boolean;
  running: boolean;
  yaw: number;
  pitch: number;
  resetId: number;
};

export function createRenderer(canvas: RenderCanvas, initial: ViewState) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    depth: false,
    antialias: false,
  }) as WebGL2RenderingContext | null;
  const renderer = context ? new WebGLRenderer({ canvas, context, alpha: true }) : null;
  const software = !renderer ? softwareRenderer(canvas) : null;
  const camera = new OrthographicCamera(-2, 2, 2, -2, 0.1, 16);
  camera.position.z = 6;
  const scene = new Scene();
  const points = createPoints(initial.index);
  scene.add(points);

  let state = initial;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let transitionStart: number | null = null;

  function changeFigure(previousIndex: number) {
    const shape = createSurface(state.index);
    if (renderer && state.running) {
      // Start at the currently visible points, even when switching mid-transition.
      const { position, origin } = points.geometry.attributes;
      const blend = points.material.uniforms.progress.value;
      const count = shape.attributes.position.count;
      const from = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const j = Math.floor((i * position.count) / count) * 3;
        for (let axis = 0; axis < 3; axis++) {
          const start = origin.array[j + axis];
          from[i * 3 + axis] = start + (position.array[j + axis] - start) * blend;
        }
      }
      // Express the previous pose in the new figure's local coordinate system.
      const base = orientations[state.index];
      const relative = new Matrix4()
        .makeRotationFromEuler(new Euler(base.x, base.y, base.z, "YXZ"))
        .invert()
        .multiply(new Matrix4().makeRotationFromEuler(points.rotation));
      const scale = base.height / orientations[previousIndex].height;
      relative.multiply(new Matrix4().makeScale(scale, scale, scale));
      shape.setAttribute("origin", new BufferAttribute(from, 3).applyMatrix4(relative));
      transitionStart = performance.now();
    } else {
      shape.setAttribute("origin", shape.attributes.position);
    }
    points.geometry.dispose();
    points.geometry = shape;
  }

  function size() {
    const { width, height, index } = state;
    const aspect = width / height;
    const viewHeight = orientations[index].height * Math.max(1, 1.14 / aspect);
    camera.top = viewHeight / 2;
    camera.bottom = -camera.top;
    camera.right = aspect * camera.top;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();

    // Supersample the small dots so they remain distinct on low-DPI displays.
    const ratio = renderer ? 2 : 1.6;
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (renderer) renderer.setSize(w, h, false);
    else {
      canvas.width = w;
      canvas.height = h;
    }
    points.material.uniforms.pointScale.value = h / (index === 0 ? 408 : 470);
  }

  function render() {
    const base = orientations[state.index];
    if (transitionStart !== null) {
      const t = state.running ? Math.min(1, (performance.now() - transitionStart) / 640) : 1;
      points.material.uniforms.progress.value = t * t * (3 - 2 * t);
      if (t === 1) transitionStart = null;
    }
    points.rotation.set(
      base.x + state.pitch + 0.12 * Math.sin(elapsed * 0.29),
      base.y + state.yaw + 0.23 * Math.sin(elapsed * 0.23),
      base.z + 0.11 * Math.sin(elapsed * 0.21),
      "YXZ",
    );
    points.material.uniforms.dark.value = state.dark ? 1 : 0;
    if (renderer) renderer.render(scene, camera);
    else software?.(points, camera);
  }

  function animate(now: number) {
    frame = 0;
    if (!state.running) return;
    if (now - last >= (renderer ? 1000 / 40 : 1000 / 24)) {
      elapsed += Math.min((now - last) / 1000, 0.05);
      last = now;
      render();
    }
    frame = requestAnimationFrame(animate);
  }

  function drawFrame() {
    render();
    if (state.running && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  size();
  drawFrame();
  canvas.addEventListener("webglcontextrestored", drawFrame);
  return {
    backend: renderer ? "webgl" : "software",
    update(next: ViewState) {
      const previous = state;
      state = next;
      const changed = next.index !== previous.index;
      if (changed) changeFigure(previous.index);
      if (changed || next.resetId !== previous.resetId) elapsed = 0;
      if (changed || next.width !== previous.width || next.height !== previous.height) size();
      drawFrame();
    },
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextrestored", drawFrame);
      points.geometry.dispose();
      points.material.dispose();
      renderer?.dispose();
    },
  };
}
