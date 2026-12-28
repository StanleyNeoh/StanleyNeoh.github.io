"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Move, Pause, Play, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { publicPath } from "@/lib/public-path";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { mountFigure } from "./mount";

const figures = [
  {
    name: "Trefoil knot",
    description:
      "A continuous curve that winds around a torus twice in one direction and three times in the other.",
  },
  {
    name: "Lorenz attractor",
    description: "A butterfly-shaped trajectory through the three-dimensional Lorenz system.",
  },
  {
    name: "Gaussian mixture",
    description: "A surface formed by the weighted sum of three bell-shaped functions.",
  },
];

export function Figure() {
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const engine = useRef<ReturnType<typeof mountFigure> | null>(null);
  const [index, setIndex] = useState(0);
  const [rotated, setRotated] = useState(false);
  const [pauseOverride, setPauseOverride] = useState<boolean | null>(null);
  const reduced = useReducedMotion();
  const paused = pauseOverride ?? !!reduced;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    engine.current = mountFigure(element);
    return () => {
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    engine.current?.change(index);
  }, [index]);

  useEffect(() => {
    engine.current?.pause(paused);
  }, [paused]);

  function step(delta: number) {
    setIndex((current) => (current + delta + figures.length) % figures.length);
    setRotated(false);
  }

  function rotate(dx: number, dy: number) {
    setRotated(true);
    engine.current?.rotate(dx, dy);
  }

  function reset() {
    setRotated(false);
    engine.current?.reset();
    stage.current?.focus({ preventScroll: true });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    engine.current?.drag(true);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const start = pointer.current;
    if (!start || start.id !== event.pointerId) return;
    const scale = Math.PI / event.currentTarget.clientWidth;
    rotate((event.clientX - start.x) * scale, (event.clientY - start.y) * scale);
    start.x = event.clientX;
    start.y = event.clientY;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    engine.current?.drag(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowUp":
        rotate(0, -0.17);
        break;
      case "ArrowDown":
        rotate(0, 0.17);
        break;
      case "ArrowLeft":
        rotate(-0.17, 0);
        break;
      case "ArrowRight":
        rotate(0.17, 0);
        break;
      case " ":
        setPauseOverride(!paused);
        break;
      case "Home":
        reset();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <figure className="figure relative select-none" aria-label="Interactive mathematical figures">
      <div className="plot relative">
        <div className="plot-grid absolute inset-0" />
        <span aria-hidden="true" className="cross top-0 left-0" />
        <span aria-hidden="true" className="cross top-0 right-0" />
        <span aria-hidden="true" className="cross bottom-0 left-0" />
        <span aria-hidden="true" className="cross bottom-0 right-0" />
        <div
          ref={stage}
          className="plot-stage absolute inset-0"
          tabIndex={0}
          role="group"
          aria-roledescription="interactive 3D figure"
          aria-label={figures[index].name}
          aria-describedby="plot-description"
          onPointerDown={startDrag}
          onPointerMove={drag}
          onLostPointerCapture={endDrag}
          onDoubleClick={reset}
          onKeyDown={onKeyDown}
        />
        <picture className="plot-poster pointer-events-none absolute inset-0">
          <source srcSet={publicPath("/trefoil-mobile.webp")} media="(max-width: 740px)" />
          <img
            src={publicPath("/trefoil.webp")}
            alt=""
            fetchPriority="high"
            width={560}
            height={491}
            className="size-full object-contain"
          />
        </picture>
        <p id="plot-description" className="sr-only">
          {figures[index].description} Drag or press the arrow keys to rotate. Press Space to toggle
          animation. Double-click or press Home to reset.
        </p>
        <span className="plot-hint pointer-events-none absolute font-mono" aria-hidden="true">
          <Move size={13} /> Drag to rotate
        </span>
      </div>
      <figcaption className="flex items-center justify-between">
        <div className="figure-title flex items-center" aria-live="polite" aria-atomic="true">
          <span className="figure-number font-mono">FIG. 0{index + 1}</span>
          <span className="figure-dash" />
          <motion.span
            key={index}
            initial={reduced || index === 0 ? false : { opacity: 0.6, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            {figures[index].name}
          </motion.span>
        </div>
        <div className="figure-controls flex items-center">
          {rotated && (
            <button
              type="button"
              className="icon-button reset-rotation"
              onClick={reset}
              aria-label="Reset rotation"
              title="Reset rotation"
            >
              <RotateCcw size={15} strokeWidth={1.8} />
            </button>
          )}
          <button
            type="button"
            className="icon-button"
            aria-label="Previous figure"
            title="Previous figure"
            onClick={() => step(-1)}
          >
            <ArrowLeft size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label={paused ? "Play animation" : "Pause animation"}
            title={paused ? "Play" : "Pause"}
            onClick={() => setPauseOverride(!paused)}
          >
            {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Next figure"
            title="Next figure"
            onClick={() => step(1)}
          >
            <ArrowRight size={18} strokeWidth={1.8} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
