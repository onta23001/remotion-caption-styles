// SwissClean — caption kata-per-kata gaya Swiss / International Typographic
// Style yang bergerak.
//
// Ciri: satu typeface, satu warna sinyal, TANPA bounce/spring — semua gerak
// memakai ease presisi. Kata masuk dengan clip-reveal dari bawah baseline
// (naik dari dalam "kotak" yang memotongnya), dan segmen dihapus dengan
// knife-cut: garis tipis menyapu teks lalu teks terpotong ke atas. Cocok
// untuk tema tegas / aturan / daftar. Jangan dicampur dengan HanaziPop
// dalam satu video — keduanya punya bahasa gerak yang berlawanan.

import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import {
  DEFAULT_ACCENT,
  DEFAULT_INK,
  DEFAULT_STROKE,
  type CaptionProps,
  type Segment,
  type Word,
} from "../types";
import { CaptionStage } from "./common";

const REVEAL_FRAMES = 10; // clip-reveal per kata
const CUT_SWEEP_FRAMES = 4; // garis knife-cut menyapu
const CUT_COLLAPSE_FRAMES = 6; // teks terpotong setelah garis lewat
const SNAP_EASE = Easing.bezier(0.7, 0, 0.2, 1);

const RevealWord: React.FC<{
  word: Word;
  accent: string;
  ink: string;
  stroke: string;
}> = ({ word, accent, ink, stroke }) => {
  const frame = useCurrentFrame();
  const age = frame - word.startFrame;

  // Naik dari bawah baseline, keluar dari clip rect — tanpa fade, tanpa bounce.
  const rise = interpolate(age, [0, REVEAL_FRAMES], [110, 0], {
    easing: SNAP_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        verticalAlign: "bottom",
        paddingBottom: "0.08em",
        marginBottom: "-0.08em",
        marginRight: "0.28em",
      }}
    >
      <span
        style={{
          display: "inline-block",
          transform: `translateY(${rise}%)`,
          color: word.keyword ? accent : ink,
          fontWeight: word.keyword ? 900 : 800,
          // Stroke tipis (3 px) di semua kata: tanpa ini kata kunci emas
          // memudar di atas background video yang terang. Ini satu-satunya
          // penyimpangan dari Swiss murni — di atas kertas stroke tidak
          // diperlukan, di atas video bergerak diperlukan.
          WebkitTextStroke: `3px ${stroke}`,
          paintOrder: "stroke fill",
        }}
      >
        {word.text}
      </span>
    </span>
  );
};

const SwissSegment: React.FC<{
  segment: Segment;
  accent: string;
  ink: string;
  stroke: string;
}> = ({ segment, accent, ink, stroke }) => {
  const frame = useCurrentFrame();
  if (frame > segment.endFrame) {
    return null;
  }

  const cutStart = segment.endFrame - CUT_SWEEP_FRAMES - CUT_COLLAPSE_FRAMES;
  const sweep = interpolate(
    frame,
    [cutStart, cutStart + CUT_SWEEP_FRAMES],
    [0, 1],
    { easing: Easing.linear, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const collapse = interpolate(
    frame,
    [cutStart + CUT_SWEEP_FRAMES, segment.endFrame],
    [0, 1],
    { easing: Easing.linear, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const lineVisible = frame >= cutStart && frame < cutStart + CUT_SWEEP_FRAMES;

  return (
    <div
      style={{
        position: "relative",
        textAlign: "center",
        lineHeight: 1.3,
        // Knife-cut: setelah garis lewat, teks terpotong ke atas.
        transform: `translateY(${-115 * collapse}%)`,
        opacity: collapse >= 1 ? 0 : 1,
      }}
    >
      {segment.words.map((word) => {
        if (frame < word.startFrame) {
          return null;
        }
        return (
          <RevealWord
            key={`${word.text}-${word.startFrame}`}
            word={word}
            accent={accent}
            ink={ink}
            stroke={stroke}
          />
        );
      })}
      {lineVisible && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "52%",
            height: 4,
            background: accent,
            transformOrigin: "left center",
            transform: `scaleX(${sweep})`,
          }}
        />
      )}
    </div>
  );
};

const SwissClosingCard: React.FC<{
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
  return (
    <div
      style={{
        textAlign: "center",
        lineHeight: 1.45,
        color: ink,
        WebkitTextStroke: `3px ${stroke}`,
        paintOrder: "stroke fill",
      }}
    >
      {lines.map((line, i) => {
        const lineStart = startFrame + i * 5;
        const age = frame - lineStart;
        if (age < 0) {
          return null;
        }
        const rise = interpolate(age, [0, REVEAL_FRAMES], [110, 0], {
          easing: SNAP_EASE,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{ overflow: "hidden", paddingBottom: "0.08em" }}
          >
            <div style={{ transform: `translateY(${rise}%)` }}>
              {line.map((part, j) => (
                <span
                  key={j}
                  style={
                    part.keyword
                      ? { color: accent, fontWeight: 900 }
                      : undefined
                  }
                >
                  {part.text}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const SwissClean: React.FC<CaptionProps> = ({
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
        <SwissSegment
          key={i}
          segment={segment}
          accent={accent}
          ink={ink}
          stroke={stroke}
        />
      ))}
      <SwissClosingCard
        lines={closingLines}
        startFrame={closingStartFrame}
        accent={accent}
        ink={ink}
        stroke={stroke}
      />
    </CaptionStage>
  );
};
