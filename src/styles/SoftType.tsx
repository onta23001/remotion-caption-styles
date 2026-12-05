// SoftType — caption kata-per-kata gaya video 11 Hikmah Harian.
//
// Ciri: tiap kata muncul dengan efek ketik yang lembut (membesar sedikit
// dari 0,92 ke 1 + memudar masuk dalam ~6 frame), kursor "|" berkedip di
// belakang kata yang sedang aktif, kata kunci emas tebal TANPA glow —
// tenang dan elegan. Cocok untuk tema tenang: dzikir, renungan, doa.

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  DEFAULT_ACCENT,
  DEFAULT_INK,
  DEFAULT_STROKE,
  type CaptionProps,
  type Segment,
  type Word,
} from "../types";
import { CaptionStage } from "./common";

const TYPE_FRAMES = 6; // durasi ketik lembut per kata
const SEGMENT_FADE_FRAMES = 8; // fade-out di akhir segmen
const CURSOR_BLINK_FRAMES = 10; // setengah periode kedip kursor

const TypedWord: React.FC<{
  word: Word;
  accent: string;
  ink: string;
  stroke: string;
}> = ({ word, accent, ink, stroke }) => {
  const frame = useCurrentFrame();
  const age = frame - word.startFrame;

  const scale = interpolate(age, [0, TYPE_FRAMES], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(age, [0, TYPE_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        transform: `scale(${scale})`,
        opacity,
        color: word.keyword ? accent : ink,
        fontWeight: word.keyword ? 900 : 800,
        marginRight: "0.28em",
        // Stroke gelap tipis di SEMUA kata (bukan cuma kata kunci):
        // tanpa ini kata kunci emas hampir hilang di background terang.
        // Kata kunci dapat 4 px karena isi emasnya paling pucat di atas
        // langit terang; kata biasa 3 px supaya tetap ringan. Lebih tebal
        // akan terasa seperti stiker dan merusak karakter tenang gaya ini.
        // Stroke bisa dimatikan lewat prop `stroke` (isi "transparent")
        // kalau background sudah gelap.
        WebkitTextStroke: `${word.keyword ? 4 : 3}px ${stroke}`,
        paintOrder: "stroke fill",
        // Tanpa glow: hanya bayangan lembut supaya terbaca.
        textShadow: "0 4px 16px rgba(0,0,0,0.5)",
      }}
    >
      {word.text}
    </span>
  );
};

/** Kursor "|" berkedip di belakang kata aktif. */
const Cursor: React.FC<{ accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const visible = Math.floor(frame / CURSOR_BLINK_FRAMES) % 2 === 0;
  return (
    <span
      style={{
        display: "inline-block",
        opacity: visible ? 1 : 0,
        color: accent,
        fontWeight: 400,
        marginLeft: "-0.1em",
        textShadow: "0 4px 16px rgba(0,0,0,0.5)",
      }}
    >
      |
    </span>
  );
};

const TypedSegment: React.FC<{
  segment: Segment;
  accent: string;
  ink: string;
  stroke: string;
}> = ({ segment, accent, ink, stroke }) => {
  const frame = useCurrentFrame();
  if (frame > segment.endFrame) {
    return null;
  }
  const fade = interpolate(
    frame,
    [segment.endFrame - SEGMENT_FADE_FRAMES, segment.endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Kata aktif = kata terakhir yang sudah mulai (untuk posisi kursor).
  const started = segment.words.filter((w) => frame >= w.startFrame);
  const active = started.length > 0 ? started[started.length - 1] : null;

  return (
    <div style={{ opacity: fade, textAlign: "center", lineHeight: 1.3 }}>
      {segment.words.map((word) => {
        if (frame < word.startFrame) {
          return null;
        }
        return (
          <React.Fragment key={`${word.text}-${word.startFrame}`}>
            <TypedWord word={word} accent={accent} ink={ink} stroke={stroke} />
            {active === word && <Cursor accent={accent} />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const SoftClosingCard: React.FC<{
  lines: CaptionProps["closingLines"];
  startFrame: number;
  accent: string;
  ink: string;
  stroke: string;
}> = ({ lines, startFrame, accent, ink, stroke }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return null;
  }
  const age = frame - startFrame;
  const opacity = interpolate(age, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(age, [0, 20], [0.98, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        textAlign: "center",
        lineHeight: 1.45,
        color: ink,
        WebkitTextStroke: `3px ${stroke}`,
        paintOrder: "stroke fill",
        textShadow: "0 4px 16px rgba(0,0,0,0.5)",
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>
          {line.map((part, j) => (
            <span
              key={j}
              style={part.keyword ? { color: accent, fontWeight: 900 } : undefined}
            >
              {part.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

export const SoftType: React.FC<CaptionProps> = ({
  segments,
  closingLines,
  closingStartFrame,
  accent = DEFAULT_ACCENT,
  ink = DEFAULT_INK,
  stroke = DEFAULT_STROKE,
}) => {
  return (
    <CaptionStage>
      {segments.map((segment, i) => (
        <TypedSegment
          key={i}
          segment={segment}
          accent={accent}
          ink={ink}
          stroke={stroke}
        />
      ))}
      <SoftClosingCard
        lines={closingLines}
        startFrame={closingStartFrame}
        accent={accent}
        ink={ink}
        stroke={stroke}
      />
    </CaptionStage>
  );
};
