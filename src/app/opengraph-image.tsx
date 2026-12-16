import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "AFFEY — For Governor · Wajir County · 2027. A New Dawn for Wajir.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const R = "M -3.4 -28 L -2.1 -44 A 2.1 2.1 0 0 1 2.1 -44 L 3.4 -28 A 3.4 3.4 0 0 1 -3.4 -28 Z";
const ANGLES = [162, 134, 106, 74, 46, 18];

/**
 * White card: the lock-up on the left, the dawn-arch portrait on the right,
 * the slogan and the dawn rule along the bottom.
 */
export default async function OpengraphImage() {
  const dir = join(process.cwd(), "assets");
  const [unbounded900, unbounded700, instrument600, portrait] = await Promise.all([
    readFile(join(dir, "fonts/Unbounded-900.ttf")),
    readFile(join(dir, "fonts/Unbounded-700.ttf")),
    readFile(join(dir, "fonts/InstrumentSans-600.ttf")),
    readFile(join(dir, "og-portrait.jpg")),
  ]);
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff" }}>
        <div style={{ display: "flex", flex: 1, padding: "56px 72px 0 72px", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingBottom: 48 }}>
            <svg width="132" height="70" viewBox="0 0 120 64">
              {ANGLES.map((a) => (
                <path key={a} d={R} fill="#d4a537" transform={`translate(60 52) rotate(${90 - a})`} />
              ))}
              <path d="M 39 52 A 21 21 0 0 1 81 52 Z" fill="#d4a537" />
              <rect x="4" y="54" width="112" height="6" rx="3" fill="#120b59" />
            </svg>
            <div style={{ marginTop: 26, fontFamily: "Instrument", fontSize: 22, letterSpacing: 4, color: "#7a3f6e" }}>
              HON. AMB. MOHAMED ABDI
            </div>
            <div style={{ marginTop: 6, fontFamily: "Unbounded", fontWeight: 900, fontSize: 132, lineHeight: 1, color: "#120b59", letterSpacing: -2 }}>
              AFFEY
            </div>
            <div style={{ marginTop: 14, fontFamily: "Instrument", fontSize: 22, letterSpacing: 3.5, color: "#0a0830" }}>
              FOR GOVERNOR · WAJIR COUNTY · 2027
            </div>
            <div style={{ display: "flex", marginTop: 40, fontFamily: "Unbounded", fontWeight: 700, fontSize: 40, color: "#120b59" }}>
              A New Dawn&nbsp;
              <span style={{ backgroundImage: "linear-gradient(transparent 60%, #ffd27a 60%)" }}>for Wajir.</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              width: 336,
              height: 515,
              borderTopLeftRadius: 168,
              borderTopRightRadius: 168,
              overflow: "hidden",
              backgroundImage: "linear-gradient(180deg,#120b59 0%,#2a1a6b 35%,#7a3f6e 68%,#e0823a 100%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portraitSrc} width={336} height={515} style={{ objectFit: "cover", objectPosition: "bottom" }} alt="" />
          </div>
        </div>
        <div style={{ display: "flex", height: 14 }}>
          <div style={{ flex: 1, background: "#7a3f6e" }} />
          <div style={{ flex: 1, background: "#e0823a" }} />
          <div style={{ flex: 1, background: "#ffd27a" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: unbounded900, weight: 900, style: "normal" },
        { name: "Unbounded", data: unbounded700, weight: 700, style: "normal" },
        { name: "Instrument", data: instrument600, weight: 600, style: "normal" },
      ],
    },
  );
}
