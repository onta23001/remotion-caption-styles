// Layout bersama semua gaya: area caption + label gaya di demo.
//
// Posisi teks disengaja SAMA untuk ketiga gaya supaya perbandingan antar
// gaya bersih: teks rata tengah, lebar 980 px, mulai ~980 px dari atas —
// aman dari area foto profil di kiri bawah (tempat teks tidak boleh lewat)
// dan dari tombol interaksi di kanan bawah.

import React from "react";
import { AbsoluteFill } from "remotion";

export const CAPTION_WIDTH = 980;
export const CAPTION_TOP = 980;
export const CAPTION_FONT_SIZE = 58;
export const CAPTION_FONT_FAMILY = "Arial, Helvetica, sans-serif";

/** Wadah caption di tengah-bawah frame. */
export const CaptionStage: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: CAPTION_TOP,
      }}
    >
      <div
        style={{
          width: CAPTION_WIDTH,
          fontFamily: CAPTION_FONT_FAMILY,
          fontSize: CAPTION_FONT_SIZE,
          fontWeight: 800,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Label kecil nama gaya di atas frame (hanya untuk demo). */
export const StyleLabel: React.FC<{
  index: number;
  name: string;
  dark?: boolean;
}> = ({ index, name, dark }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: CAPTION_FONT_FAMILY,
        fontSize: 30,
        fontWeight: 700,
        letterSpacing: 4,
        color: dark ? "rgba(27,27,27,0.65)" : "rgba(255,255,255,0.75)",
        textShadow: dark
          ? "none"
          : "0 2px 10px rgba(0,0,0,0.5)",
      }}
    >
      {index} · {name}
    </div>
  );
};
