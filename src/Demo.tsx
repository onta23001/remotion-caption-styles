// Demo — satu komposisi 12,5 dtk yang menampilkan ketiga gaya bergantian,
// plus mode satu gaya penuh untuk perbandingan.
//
// Teks contoh netral (tanpa VO, visual saja):
//   "Jangan putus asa dari rahmat Allah. Allah mengampuni semua dosa
//    bagi yang bertaubat."
// Background dibuat sendiri dari gradien CSS — TIDAK memakai aset produksi
// (tanpa karakter Ayah & Anak, tanpa klip Flow).

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HanaziPop } from "./styles/HanaziPop";
import { SwissClean } from "./styles/SwissClean";
import { SoftType } from "./styles/SoftType";
import { StyleLabel } from "./styles/common";
import {
  DEMO_DURATION_FRAMES,
  type CaptionProps,
  type Segment,
  type Word,
} from "./types";

export type DemoMode = "all" | "hanazi" | "swiss" | "soft";

const BLOCK_FRAMES = 125; // 3 blok x 125 frame = 375 frame

// Satu kalimat, dipakai ulang di tiap blok supaya perbandingan bersih.
const SENTENCE_A: { text: string; start: number; keyword?: boolean }[] = [
  { text: "Jangan", start: 0 },
  { text: "putus", start: 15 },
  { text: "asa", start: 28 },
  { text: "dari", start: 38 },
  { text: "rahmat", start: 46, keyword: true },
  { text: "Allah.", start: 57, keyword: true },
];

const SENTENCE_B: { text: string; start: number; keyword?: boolean }[] = [
  { text: "Allah", start: 80 },
  { text: "mengampuni", start: 97, keyword: true },
  { text: "semua", start: 116 },
  { text: "dosa", start: 128 },
  { text: "bagi", start: 142 },
  { text: "yang", start: 155 },
  { text: "bertaubat.", start: 158 },
];

const CLOSING: CaptionProps["closingLines"] = [
  [
    { text: "Jangan putus asa dari " },
    { text: "rahmat Allah.", keyword: true },
  ],
  [{ text: "Pintu taubat selalu terbuka." }],
];

function toWords(
  raw: { text: string; start: number; keyword?: boolean }[],
  shift: number
): Word[] {
  return raw.map((w) => ({
    text: w.text,
    startFrame: w.start + shift,
    endFrame: w.start + shift + 12,
    keyword: w.keyword,
  }));
}

function blockProps(blockStart: number): CaptionProps {
  return {
    segments: [
      { words: toWords(SENTENCE_A, blockStart), endFrame: blockStart + 78 },
    ],
    closingLines: CLOSING,
    closingStartFrame: blockStart + 90,
  };
}

function fullProps(): CaptionProps {
  return {
    segments: [
      { words: toWords(SENTENCE_A, 0), endFrame: 78 },
      { words: toWords(SENTENCE_B, 0), endFrame: 182 },
    ],
    closingLines: CLOSING,
    closingStartFrame: 195,
  };
}

// Background buatan sendiri (gradien CSS), satu per gaya.
const HanaziBg: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(245,193,93,0.22) 0%, rgba(245,193,93,0) 70%), linear-gradient(180deg, #0E3A3A 0%, #14524A 55%, #0A2E2E 100%)",
    }}
  />
);

const SwissBg: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: "#F4F1EA",
      backgroundImage:
        "repeating-linear-gradient(90deg, transparent 0px, transparent 89px, rgba(0,0,0,0.07) 89px, rgba(0,0,0,0.07) 90px)",
    }}
  >
    {/* Garis sinyal Swiss: satu garis aksen horizontal */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 240,
        height: 10,
        background: "#B45309",
      }}
    />
  </AbsoluteFill>
);

const SoftBg: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse 80% 40% at 50% 100%, rgba(245,193,93,0.14) 0%, rgba(245,193,93,0) 70%), linear-gradient(180deg, #232946 0%, #3B2F4A 60%, #1D1B2E 100%)",
    }}
  />
);

type StyleDef = {
  id: DemoMode;
  label: string;
  bg: React.FC;
  render: (props: CaptionProps) => React.ReactNode;
  ink: string;
  accent: string;
  darkLabel?: boolean;
};

const STYLES: StyleDef[] = [
  {
    id: "hanazi",
    label: "HanaziPop",
    bg: HanaziBg,
    render: (props) => <HanaziPop {...props} />,
    ink: "#FFFFFF",
    accent: "#F5C15D",
  },
  {
    id: "swiss",
    label: "SwissClean",
    bg: SwissBg,
    render: (props) => <SwissClean {...props} />,
    ink: "#1B1B1B",
    accent: "#B45309",
    darkLabel: true,
  },
  {
    id: "soft",
    label: "SoftType",
    bg: SoftBg,
    render: (props) => <SoftType {...props} />,
    ink: "#FFFFFF",
    accent: "#F5C15D",
  },
];

export const Demo: React.FC<{ mode?: DemoMode }> = ({ mode = "all" }) => {
  const frame = useCurrentFrame();

  if (mode === "all") {
    const blockIndex = Math.min(
      Math.floor(frame / BLOCK_FRAMES),
      STYLES.length - 1
    );
    const style = STYLES[blockIndex];
    const blockStart = blockIndex * BLOCK_FRAMES;
    const props = blockProps(blockStart);
    const Bg = style.bg;
    return (
      <AbsoluteFill>
        <Bg />
        <StyleLabel
          index={blockIndex + 1}
          name={style.label}
          dark={style.darkLabel}
        />
        {style.render({ ...props, ink: style.ink, accent: style.accent })}
      </AbsoluteFill>
    );
  }

  const style = STYLES.find((s) => s.id === mode) ?? STYLES[0];
  const Bg = style.bg;
  return (
    <AbsoluteFill>
      <Bg />
      <StyleLabel index={1} name={style.label} dark={style.darkLabel} />
      {style.render({ ...fullProps(), ink: style.ink, accent: style.accent })}
    </AbsoluteFill>
  );
};

export const DemoDuration = DEMO_DURATION_FRAMES;

export const demoSegmentsForDocs = (): Segment[] => fullProps().segments;
