'use client';

import React, { useEffect, useRef, useState } from 'react';
import { puedeActivarPista } from '@/lib/experiencia';
import './BotonesAudio.css';

/**
 * BotonesAudio — Reproductores de audio del sistema "San Lorenzo".
 * 3 componentes fieles al diseño: AudioHero, AudioTracks, AudioPills.
 *
 * Estados: idle / playing (glyph play↔pausa, ecualizador, barra de progreso).
 *
 * Las pistas llegan por props, desde el catálogo. Si la pista trae `url`,
 * el progreso sale del elemento <audio>. Si no hay archivo, no se simula.
 */

/* Glyph play (triángulo) / pausa (dos barras) — CSS puro, color = currentColor */
function Glyph({ playing }: { playing: boolean }) {
  return playing ? (
    <span className="pause">
      <i />
      <i />
    </span>
  ) : (
    <span className="tri" />
  );
}

/* ---- 01 · Play principal (hero) ---- */
export interface AudioHeroProps {
  /** Eyebrow superior. Default "Relato principal". */
  kicker?: string;
  /** Título del relato (Cormorant Garamond italic). */
  titulo: string;
  /** Texto de duración / tipo, ej: "02:14 · narración". */
  duracion: string;
  /** Click de play/pausa (enganchá tu <audio> real acá). */
  onToggle?: (playing: boolean) => void;
}
export function AudioHero({ kicker = 'Relato principal', titulo, duracion, onToggle }: AudioHeroProps) {
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    setPlaying((p) => {
      const next = !p;
      onToggle?.(next);
      return next;
    });
  };
  return (
    <div className="hero">
      <button
        className={`big${playing ? ' playing' : ''}`}
        aria-label={playing ? 'Pausar relato principal' : 'Reproducir relato principal'}
        onClick={toggle}
      >
        <span className="ico glyph">
          <Glyph playing={playing} />
        </span>
      </button>
      <div className="meta">
        <div className="k">{kicker}</div>
        <div className="ti">{titulo}</div>
        <div className="du">{duracion}</div>
      </div>
    </div>
  );
}

/* ---- 02 · Lista de pistas (una a la vez + progreso) ---- */
export interface AudioTrack {
  titulo: string;
  sub: string;
  duracion: string;
  url?: string | null;
}
export interface AudioTracksProps {
  tracks: AudioTrack[];
}
export function AudioTracks({ tracks }: AudioTracksProps) {
  const [active, setActive] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const actual = audioRef.current;
    return () => {
      actual?.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (active === null || !tracks[active]?.url) {
      audio.pause();
      return;
    }
    const pista = tracks[active];
    if (!pista?.url) return;
    if (audio.src !== new URL(pista.url, window.location.origin).href) {
      audio.src = pista.url;
    }
    audio.play().catch(() => undefined);
  }, [active, tracks]);

  const toggle = (i: number) => {
    if (!puedeActivarPista(tracks[i]?.url)) return;
    setProgress(0);
    setActive((cur) => (cur === i ? null : i));
  };

  return (
    <div className="tracks">
      {tracks.map((t, i) => {
        const isActive = active === i;
        return (
          <button
            key={i}
            type="button"
            className={`track${isActive ? ' active' : ''}${t.url ? ' has-file' : ''}`}
            onClick={() => toggle(i)}
            aria-disabled={!t.url}
          >
            <div className="btn">
              <span className="glyph">
                <Glyph playing={isActive && Boolean(t.url)} />
              </span>
            </div>
            <div className="info">
              <div className="ti">{t.titulo}</div>
              <div className="sub">{t.url ? t.sub : 'Todavía no hay archivo de audio'}</div>
              <div className="eq">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="dur">{t.duracion}</div>
            <span className="prog" style={{ width: isActive ? `${progress}%` : 0 }} />
          </button>
        );
      })}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
        }}
        onEnded={() => setActive(null)}
      />
    </div>
  );
}

/* ---- 03 · Píldoras compactas (cada una toggle independiente) ---- */
function Pill({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  return (
    <button className="pill" onClick={() => setOn((o) => !o)}>
      <span className="dot">
        <Glyph playing={on} />
      </span>
      {label}
    </button>
  );
}
export interface AudioPillsProps {
  pills: string[];
}
export function AudioPills({ pills }: AudioPillsProps) {
  return (
    <div className="pills">
      {pills.map((label, i) => (
        <Pill key={i} label={label} />
      ))}
    </div>
  );
}
