# remotion-caption-styles

Gaya caption kata-per-kata untuk Remotion — ditulis dari nol, tanpa menyalin
kode dari repo mana pun.

Tiga gaya dalam satu paket, semuanya memakai props yang sama sehingga ganti
gaya tidak perlu ganti data:

| Gaya | Karakter | Cocok untuk |
| --- | --- | --- |
| **HanaziPop** | Kata pop masuk dengan overshoot, rotasi kecil, wiggle lembut, kata kunci emas + sparkle, stroke gelap tebal | Tema semangat / ajakan |
| **SwissClean** | Clip-reveal dari bawah baseline, tanpa bounce, penghapusan knife-cut, satu warna sinyal | Tema tegas / aturan / daftar |
| **SoftType** | Efek ketik lembut per kata + kursor berkedip, kata kunci emas tanpa glow | Tema tenang: dzikir, renungan, doa |

> **Peringatan SoftType:** gaya ini memakai stroke gelap tipis (3 px,
> kata kunci 4 px — isi emasnya paling pucat di atas langit terang),
> aktif secara default lewat prop `stroke`, supaya teks tetap terbaca di
> background terang. Kalau stroke dimatikan (`stroke: "transparent"`),
> SoftType **hanya cocok untuk background gelap/sedang** — di langit
> terang kata kunci emasnya hampir hilang. SwissClean juga memakai stroke
> tipis 3 px secara default dengan alasan yang sama (satu-satunya
> penyimpangan dari Swiss murni); HanaziPop memakai stroke tebal 7 px.

Jangan campur HanaziPop dan SwissClean dalam satu video — bahasa geraknya
berlawanan (yang satu penuh bounce, yang satu melarang bounce).

> **English summary:** Word-by-word caption styles for Remotion (1080x1920
> vertical short-form). Three styles — `HanaziPop`, `SwissClean`,
> `SoftType` — share one props interface (`CaptionProps`), so you can swap
> styles without changing timing data. MIT licensed.

## Instalasi

```bash
npm install
```

Butuh Node 18+ dan ffmpeg (untuk render). Paket ini memakai Remotion 4.

## Cara pakai

```tsx
import { HanaziPop } from "./styles/HanaziPop";
import type { CaptionProps } from "./types";

const props: CaptionProps = {
  segments: [
    {
      words: [
        { text: "Jangan", startFrame: 0, endFrame: 12 },
        { text: "putus", startFrame: 15, endFrame: 27 },
        { text: "asa", startFrame: 28, endFrame: 40 },
        { text: "rahmat", startFrame: 46, endFrame: 58, keyword: true },
        { text: "Allah.", startFrame: 57, endFrame: 70, keyword: true },
      ],
      endFrame: 78,
    },
  ],
  closingLines: [
    [{ text: "Jangan putus asa dari " }, { text: "rahmat Allah.", keyword: true }],
    [{ text: "Pintu taubat selalu terbuka." }],
  ],
  closingStartFrame: 195,
  accent: "#F5C15D", // opsional, default emas
  ink: "#FFFFFF",    // opsional, default putih
};

export const MyVideo = () => <HanaziPop {...props} />;
```

Timing kata (`startFrame`/`endFrame`, 30 fps) harus **diukur dari voice-over
asli** — mis. dengan faster-whisper — bukan diperkirakan. Caption hanya
sinkron kalau timing-nya benar.

Ganti gaya tinggal ganti komponennya — `SwissClean` atau `SoftType` dengan
props yang sama:

```tsx
import { SwissClean } from "./styles/SwissClean";
export const MyVideo = () => <SwissClean {...props} />;
```

## Demo

Komposisi `CaptionStylesDemo` (12,5 dtk, 1080x1920, 30 fps) menampilkan
ketiga gaya bergantian dengan kalimat contoh yang sama. Ada juga komposisi
satu gaya penuh: `HanaziPop`, `SwissClean`, `SoftType`.

```bash
npm run render   # render CaptionStylesDemo ke out/demo.mp4
```

Ketiga gaya juga sudah diuji di atas video asli (bukan demo gradien):
komposisi `TestRealHanazi`, `TestRealSoft`, `TestRealSwiss` di
`src/TestReal.tsx` memakai klip + VO produksi yang sama. Aset test itu
tinggal di `public/test/` dan **sengaja di-ignore** (lihat `.gitignore`) —
bukan bagian dari paket yang dipublish.

## Cara tambah gaya baru

1. Buat file baru di `src/styles/NamaGaya.tsx` yang menerima `CaptionProps`
   dan mengekspor komponen React.
2. Pakai `CaptionStage` dari `src/styles/common.tsx` supaya posisi teks
   konsisten (tengah-bawah, aman dari area foto profil kiri bawah).
3. Daftarkan gaya di `src/Demo.tsx` (array `STYLES`) dan komposisi baru di
   `src/Root.tsx` kalau perlu.
4. Satu gaya = satu bahasa gerak. Jangan mencampur bounce dan no-bounce
   dalam satu komponen.

## Struktur

```
src/
  types.ts              # Word, Segment, CaptionProps + konstanta demo
  index.ts              # registerRoot
  Root.tsx              # 4 komposisi (demo + 3 gaya tunggal)
  Demo.tsx              # demo 3 blok + data contoh
  styles/
    common.tsx          # CaptionStage + StyleLabel (layout bersama)
    HanaziPop.tsx       # pop overshoot + wiggle + sparkle
    SwissClean.tsx      # clip-reveal + knife-cut
    SoftType.tsx        # ketik lembut + kursor berkedip
```

## Lisensi

MIT — lihat `LICENSE`. Hak cipta: Hikmah Harian (2026).
