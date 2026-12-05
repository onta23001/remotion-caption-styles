// TestReal — uji ulang paket dengan aset produksi sungguhan (bukan demo
// gradien). File test terpisah; tidak mengubah gaya apa pun di paket ini.
//
// Aset (disalin ke public/test/, folder facebook-pro tidak disentuh):
//   - bg-taubat.mp4 .......... background video 11 (720x1280, 12,5 dtk)
//   - vo-taubat.wav .......... VO Achird 5,93 dtk
// Timing kata NYATA dari faster-whisper atas VO tersebut (13 kata,
// ucapan 0,00-5,72 dtk); frame = round(detik * 30). Ejaan tampilan
// mengikuti naskah asli (bukan mentahan Whisper: "rahmat" bukan "Rahmat",
// "Allah." tanpa koma). Kartu penutup sama seperti video 11.

import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, staticFile } from "remotion";
import { HanaziPop } from "./styles/HanaziPop";
import { SoftType } from "./styles/SoftType";
import { SwissClean } from "./styles/SwissClean";
import { DEMO_DURATION_FRAMES, type CaptionProps } from "./types";

const TAUBAT_PROPS: CaptionProps = {
  segments: [
    {
      words: [
        { text: "Jangan", startFrame: 0, endFrame: 15 },
        { text: "putus", startFrame: 15, endFrame: 28 },
        { text: "asa", startFrame: 28, endFrame: 38 },
        { text: "dari", startFrame: 38, endFrame: 46 },
        { text: "rahmat", startFrame: 46, endFrame: 57, keyword: true },
        { text: "Allah.", startFrame: 57, endFrame: 68, keyword: true },
      ],
      endFrame: 78,
    },
    {
      words: [
        { text: "Allah", startFrame: 80, endFrame: 97 },
        { text: "mengampuni", startFrame: 97, endFrame: 116, keyword: true },
        { text: "semua", startFrame: 116, endFrame: 128 },
        { text: "dosa", startFrame: 128, endFrame: 142 },
        { text: "bagi", startFrame: 142, endFrame: 155 },
        { text: "yang", startFrame: 155, endFrame: 158 },
        { text: "bertaubat.", startFrame: 158, endFrame: 172 },
      ],
      endFrame: 182,
    },
  ],
  closingLines: [
    [{ text: "Jangan putus asa dari " }, { text: "rahmat Allah.", keyword: true }],
    [{ text: "Pintu taubat selalu terbuka." }],
  ],
  closingStartFrame: 195,
};

export const TestReal: React.FC<{ mode: "hanazi" | "soft" | "swiss" }> = ({
  mode,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <OffthreadVideo
        src={staticFile("test/bg-taubat.mp4")}
        volume={0}
        style={{ width: 1080, height: 1920 }}
      />
      <Audio src={staticFile("test/vo-taubat.wav")} />
      {mode === "hanazi" ? (
        <HanaziPop {...TAUBAT_PROPS} />
      ) : mode === "swiss" ? (
        <SwissClean {...TAUBAT_PROPS} />
      ) : (
        <SoftType {...TAUBAT_PROPS} />
      )}
    </AbsoluteFill>
  );
};

export const TestRealDuration = DEMO_DURATION_FRAMES;
