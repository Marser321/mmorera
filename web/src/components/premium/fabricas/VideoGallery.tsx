"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { LocalizedText } from "@/types/site";
import { useResolvedMediaQuery } from "@/hooks/useMediaQuery";

type Format = "portrait" | "landscape";

type Media = { src: string; poster: string; duration: string; captions?: string };

export interface VideoGalleryItem {
  slug: string;
  title: LocalizedText;
  group?: { id: string; label: LocalizedText };
  poster: { src: string; alt: LocalizedText };
  src: string;
  duration: string;
  tools: string[];
  note?: string;
  format?: Format;
  captions?: string;
  landscape?: Media;
}

const copy = {
  es: {
    title: "Piezas hechas con este sistema", projects: "Elegir un proyecto", pieces: "Videos del proyecto",
    format: "Formato del video", portrait: "Vertical", landscape: "Horizontal", watch: "Ver el video",
    previous: "Video anterior", next: "Video siguiente", failed: "No se pudo reproducir en esta página.", open: "Abrir el video",
  },
  en: {
    title: "Pieces made with this system", projects: "Choose a project", pieces: "Project videos",
    format: "Video format", portrait: "Portrait", landscape: "Landscape", watch: "Watch the video",
    previous: "Previous video", next: "Next video", failed: "The video could not play here.", open: "Open the video",
  },
};

function groupVideos(videos: VideoGalleryItem[]) {
  const groups = new Map<string, { id: string; label?: LocalizedText; videos: VideoGalleryItem[] }>();
  for (const item of videos) {
    const id = item.group?.id ?? "all";
    const group = groups.get(id);
    if (group) group.videos.push(item);
    else groups.set(id, { id, label: item.group?.label, videos: [item] });
  }
  return Array.from(groups.values());
}

function mediaFor(item: VideoGalleryItem, preferredFormat: Format): Media & { format: Format } {
  if (item.landscape && preferredFormat === "landscape") return { ...item.landscape, format: "landscape" };
  return { src: item.src, poster: item.poster.src, duration: item.duration, captions: item.captions, format: item.format ?? "portrait" };
}

export function VideoGallery({ videos, language, demo = false }: { videos: VideoGalleryItem[]; language: "es" | "en"; demo?: boolean }) {
  const [selection, setSelection] = useState({ group: 0, film: 0 });
  const [override, setOverride] = useState<Format | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const id = useId();
  const wide = useResolvedMediaQuery("(min-width: 768px)");
  const groups = groupVideos(videos);
  const group = groups[selection.group];
  const item = group?.videos[selection.film];
  const preferredFormat = override ?? (wide ? "landscape" : "portrait");
  const c = copy[language];

  useEffect(() => { if (playing) videoRef.current?.focus({ preventScroll: true }); }, [playing]);
  if (!item) return null;
  const media = mediaFor(item, preferredFormat);

  function stop() {
    setPlaying(false);
    setFailed(false);
  }

  function choose(groupIndex: number, filmIndex: number) {
    if (filmIndex < 0 || filmIndex >= groups[groupIndex].videos.length) return;
    if (groupIndex === selection.group && filmIndex === selection.film) return;
    stop();
    setOverride(null);
    setSelection({ group: groupIndex, film: filmIndex });
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.3 * Math.abs(dy)) {
      choose(selection.group, selection.film + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <section data-video-gallery aria-labelledby={`${id}-title`} className="video-gallery">
      <h2 id={`${id}-title`}>{c.title}</h2>
      {groups.length > 1 && <div role="group" aria-label={c.projects} className="video-gallery-groups">
        {groups.map((entry, index) => <button key={entry.id} type="button" aria-pressed={selection.group === index} onClick={() => choose(index, 0)}>{entry.label?.[language]}</button>)}
      </div>}
      <div className="video-gallery-spread">
        <div className="video-gallery-stage" data-gallery-format={media.format} data-playing={playing || undefined}
          onPointerDown={event => { if (!playing && event.pointerType === "touch") gesture.current = { x: event.clientX, y: event.clientY }; }}
          onPointerUp={finishSwipe} onPointerCancel={() => { gesture.current = null; }}>
          {group.videos.slice(Math.max(0, selection.film - 1), selection.film + 2).map((preview) => {
            const offset = group.videos.indexOf(preview) - selection.film;
            const active = offset === 0;
            const source = mediaFor(preview, preferredFormat);
            return (
              <div className="video-gallery-device" key={preview.slug} data-device-format={source.format}
                data-position={active ? "active" : offset < 0 ? "previous" : "next"} aria-hidden={!active || undefined}>
                {active && playing ? <video key={media.src} ref={videoRef} controls playsInline autoPlay preload="metadata" poster={media.poster}
                  tabIndex={0} aria-label={item.title[language]} onError={() => { setPlaying(false); setFailed(true); }}>
                  <source src={media.src} type="video/mp4" />
                  {media.captions && <track kind="captions" srcLang="es" label="Español" src={media.captions} />}
                </video> : <Image src={source.poster} alt={active ? preview.poster.alt[language] : ""} fill sizes="(min-width: 1024px) 55vw, 90vw"
                  unoptimized={source.poster.startsWith("data:")} />}
              </div>
            );
          })}
        </div>
        <article className="video-gallery-details" aria-labelledby={`${id}-film`}>
          <div aria-live="polite">
            <h3 id={`${id}-film`}>{item.title[language]}</h3>
            {demo && <p className="video-gallery-note">Demo</p>}
            {item.note && <p className="video-gallery-note">{item.note}</p>}
            {item.tools.map(tool => <p className="video-gallery-description" key={tool}>{tool}</p>)}
          </div>
          {item.landscape && <div role="group" aria-label={c.format} className="video-gallery-formats">
            {(["portrait", "landscape"] as const).map(format => <button key={format} type="button" aria-pressed={media.format === format}
              onClick={() => { if (media.format !== format) { stop(); setOverride(format); } }}>{c[format]}</button>)}
          </div>}
          <button type="button" className="video-gallery-watch" onClick={() => { setFailed(false); setPlaying(true); }} aria-labelledby={`${id}-watch ${id}-film`}>
            <Play size={16} aria-hidden /><span id={`${id}-watch`}>{c.watch} · {media.duration}</span>
          </button>
          {failed && <p role="status" className="video-gallery-note">{c.failed} <a href={media.src}>{c.open}</a></p>}
          {group.videos.length > 1 && <div className="video-gallery-others">
            <div className="video-gallery-arrows">
              <button type="button" aria-label={c.previous} disabled={selection.film === 0} onClick={() => choose(selection.group, selection.film - 1)}><ArrowLeft size={18} aria-hidden /></button>
              <span aria-live="polite">{selection.film + 1} / {group.videos.length}</span>
              <button type="button" aria-label={c.next} disabled={selection.film === group.videos.length - 1} onClick={() => choose(selection.group, selection.film + 1)}><ArrowRight size={18} aria-hidden /></button>
            </div>
            <ul aria-label={c.pieces} className="video-gallery-list">
              {group.videos.map((entry, index) => <li key={entry.slug}><button type="button" aria-current={index === selection.film ? "true" : undefined}
                onClick={() => choose(selection.group, index)}>{entry.title[language]}</button></li>)}
            </ul>
          </div>}
        </article>
      </div>
    </section>
  );
}
