"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { publicPath } from "@/lib/public-path";
import styles from "./gallery.module.css";

export type Frame = {
  title: string;
  src: `/kinetic-overcharge/${string}`;
  alt: string;
  caption: string;
};

export type Collection = { name: string; frames: Frame[] };

type GalleryProps = {
  label: string;
  collections: Collection[];
  selector?: string;
};

export function Gallery({ label, collections, selector }: GalleryProps) {
  const group = useId();
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [collection, setCollection] = useState(0);
  const [index, setIndex] = useState(0);
  const { frames, name } = collections[collection];
  const frame = frames[index];
  const src = publicPath(frame.src);

  function step(delta: number) {
    setIndex((i) => (i + delta + frames.length) % frames.length);
  }

  return (
    <figure className={styles.gallery} aria-label={label}>
      {selector && (
        <label className={styles.selector}>
          {selector}
          <select
            value={collection}
            onChange={(event) => {
              const next = Number(event.target.value);
              setCollection(next);
              // Keep the same view when comparing arenas, even across a change of map.
              const match = collections[next].frames.findIndex((item) => item.title === frame.title);
              setIndex(Math.max(0, match));
            }}
          >
            {collections.map(({ name }, i) => <option value={i} key={name}>{name}</option>)}
          </select>
        </label>
      )}
      <a
        className={styles.full}
        href={src}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (!viewer.current?.showModal) return;
          event.preventDefault();
          viewer.current.showModal();
        }}
      >
        <Image src={src} alt={frame.alt} fill unoptimized />
        <span className={styles.expand}>
          <Maximize2 aria-hidden size={16} />
          <span className="sr-only">Open full-size image</span>
        </span>
      </a>
      <fieldset className={styles.strip}>
        <legend className="sr-only">{name}</legend>
        {frames.map(({ title, src }, i) => (
          <label key={src}>
            <input
              className="sr-only"
              type="radio"
              name={group}
              value={title}
              checked={i === index}
              onChange={() => setIndex(i)}
            />
            <Image src={publicPath(src)} alt="" width={160} height={90} unoptimized />
            {title}
          </label>
        ))}
      </fieldset>
      <dialog
        ref={viewer}
        className={styles.viewer}
        aria-label={`${name} image viewer`}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          else if (event.key === "ArrowRight") step(1);
          else return;
          event.preventDefault();
        }}
      >
        <div className={styles.toolbar}>
          <span>{name}</span>
          <a href={src}>Image file <ArrowUpRight size={15} aria-hidden /></a>
          <button type="button" onClick={() => viewer.current?.close()} aria-label="Close image viewer">
            <X size={22} />
          </button>
        </div>
        <div
          className={styles.enlarged}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!touch.current) return;
            const dx = changedTouches[0].clientX - touch.current.x;
            const dy = changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1);
          }}
        >
          <Image src={src} alt={frame.alt} fill unoptimized />
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft /></button>
          <div aria-live="polite" aria-atomic="true">
            <strong>{index + 1} / {frames.length} · {frame.title}</strong>
            {frame.caption}
          </div>
          <button type="button" onClick={() => step(1)} aria-label="Next image"><ChevronRight /></button>
        </div>
      </dialog>
      <noscript>
        {collections.map(({ name, frames }) => (
          <p key={name}>
            {name}
            {frames.map(({ src, title }) => <a key={src} href={publicPath(src)}>{title}</a>)}
          </p>
        ))}
      </noscript>
      <figcaption aria-live="polite" aria-atomic="true">{frame.caption}</figcaption>
    </figure>
  );
}
