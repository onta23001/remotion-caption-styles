// HanaziPop — caption kata-per-kata gaya variety-show yang diredam.
//
// Ciri: tiap kata "pop" masuk dengan overshoot (membesar lalu mengecil ke
// ukuran normal), rotasi kecil saat masuk, goyangan lembut selama kata
// ditahan, kata kunci emas + sparkle kecil, dan stroke gelap tebal supaya
// teks tetap terbaca di background terang. Cocok untuk tema semangat /
// ajakan. Untuk tema tenang, pakai SoftType.
//
// Teknik ini ditulis dari nol di sini; ide geraknya (pop overshoot ~8 frame,
// wiggle saat ditahan, teks multi-lapis, sparkle) dipelajari dari membaca
// deskripsi gaya "Variety Captions / Hanazi" — bukan salinan kode siapa pun.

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

const POP_FRAMES = 8; // durasi pop overshoot per kata
const SEGMENT_FADE_FRAMES = 8; // fade-out di akhir segmen
const SPARKLE_LIFE_FRAMES = 26;

function popScale(age: number): number {
  return interpolate(age, [0, 5, POP_FRAMES], [0, 1.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function entryRotation(age: number): number {
  return interpolate(age, [0, POP_FRAMES], [-4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function holdWiggle(age: number): number {
  if (age <= POP_FRAMES) {
    return 0;
  }
  return Math.sin((age - POP_FRAMES) * 0.18) * 1.2;
}

const PopWord: React.FC<{
  word: Word;
  accent: string;
  ink: string;
  stroke: string;
}> = ({ word, accent, ink, stroke }) => {
  const frame = useCurrentFrame();
  const age = frame - word.startFrame;

  const opacity = interpolate(age, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        transform: `scale(${popScale(age)}) rotate(${
          entryRotation(age) + holdWiggle(age)
        }deg)`,
        opacity,
        color: word.keyword ? accent : ink,
        fontWeight: word.keyword ? 900 : 800,
        marginRight: "0.28em",
        WebkitTextStroke: `7px ${stroke}`,
        paintOrder: "stroke fill",
        textShadow: word.keyword
          ? `0 0 22px ${accent}66, 0 4px 20px rgba(0,0,0,0.55)`
          : "0 4px 20px rgba(0,0,0,0.55)",
      }}
    >
      {word.text}
    </span>
  );
};

const Sparkle: React.FC<{ startFrame: number; accent: string }> = ({
  startFrame,
  accent,
}) => {
  const frame = useCurrentFrame();
  const age = frame - startFrame;
  if (age < 0 || age > SPARKLE_LIFE_FRAMES) {
    return null;
  }
  const scale = interpolate(age, [0, 4, 8], [0, 1.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(age, [16, SPARKLE_LIFE_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <span
      style={{
        display: "inline-block",
        transform: `scale(${scale})`,
        opacity,
        color: accent,
        fontSize: "0.55em",
        verticalAlign: "super",
        marginLeft: "-0.05em",
        marginRight: "0.1em",
        textShadow: `0 0 14px ${accent}cc`,
      }}
    >
      ✦
    </span>
  );
};

const PopSegment: React.FC<{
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

  return (
    <div style={{ opacity: fade, textAlign: "center", lineHeight: 1.3 }}>
      {segment.words.map((word) => {
        if (frame < word.startFrame) {
          return null;
        }
        return (
          <React.Fragment key={`${word.text}-${word.startFrame}`}>
            <PopWord word={word} accent={accent} ink={ink} stroke={stroke} />
            {word.keyword && (
              <Sparkle startFrame={word.startFrame} accent={accent} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const PopClosingCard: React.FC<{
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
  const scale = interpolate(age, [0, 6, 12], [0.9, 1.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotation = interpolate(age, [0, 12], [-2, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wiggle = age > 12 ? Math.sin((age - 12) * 0.12) * 0.8 : 0;
  const opacity = interpolate(age, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) rotate(${rotation + wiggle}deg)`,
        textAlign: "center",
        lineHeight: 1.45,
        color: ink,
        WebkitTextStroke: `6px ${stroke}`,
        paintOrder: "stroke fill",
        textShadow: "0 4px 20px rgba(0,0,0,0.55)",
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>
          {line.map((part, j) => (
            <span
              key={j}
              style={
                part.keyword
                  ? {
                      color: accent,
                      fontWeight: 900,
                      textShadow: `0 0 22px ${accent}66, 0 4px 20px rgba(0,0,0,0.55)`,
                    }
                  : undefined
              }
            >
              {part.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

export const HanaziPop: React.FC<CaptionProps> = ({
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
        <PopSegment
          key={i}
          segment={segment}
          accent={accent}
          ink={ink}
          stroke={stroke}
        />
      ))}
      <PopClosingCard
        lines={closingLines}
        startFrame={closingStartFrame}
        accent={accent}
        ink={ink}
        stroke={stroke}
      />
    </CaptionStage>
  );
};
