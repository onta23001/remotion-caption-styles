// Tipe data bersama untuk semua gaya caption di paket ini.
//
// Satu kata = satu kemunculan di layar. `startFrame`/`endFrame` dihitung
// dari voice-over asli (mis. hasil faster-whisper, 30 fps), bukan dari
// perkiraan — caption kata-per-kata hanya sinkron kalau timing-nya terukur.

export type Word = {
  /** Teks kata persis seperti yang diucapkan (termasuk tanda baca). */
  text: string;
  /** Frame kata mulai muncul (= awal kata di VO). */
  startFrame: number;
  /** Frame kata selesai diucapkan. */
  endFrame: number;
  /** Kata/frasa kunci — dirender dengan warna aksen oleh tiap gaya. */
  keyword?: boolean;
};

export type Segment = {
  /** Kata-kata dalam satu kalimat/segmen. */
  words: Word[];
  /** Frame segmen selesai dan mulai menghilang. */
  endFrame: number;
};

export type ClosingPart = {
  text: string;
  keyword?: boolean;
};

/** Props yang sama untuk ketiga gaya — ganti gaya tanpa ganti data. */
export type CaptionProps = {
  /** Segmen kalimat, berurutan. */
  segments: Segment[];
  /** Baris kartu penutup (bukan bagian VO). */
  closingLines: ClosingPart[][];
  /** Frame kartu penutup mulai muncul. */
  closingStartFrame: number;
  /** Warna aksen (kata kunci). Default: emas. */
  accent?: string;
  /** Warna teks utama. Default: putih. */
  ink?: string;
  /** Warna outline/stroke teks (untuk gaya yang memakai stroke). */
  stroke?: string;
};

/** Durasi demo standar: 12,5 detik @ 30 fps, 1080x1920. */
export const DEMO_FPS = 30;
export const DEMO_DURATION_FRAMES = 375;
export const DEMO_WIDTH = 1080;
export const DEMO_HEIGHT = 1920;

/** Warna default paket. */
export const DEFAULT_ACCENT = "#F5C15D"; // emas
export const DEFAULT_INK = "#FFFFFF";
export const DEFAULT_STROKE = "rgba(14, 30, 30, 0.92)";
