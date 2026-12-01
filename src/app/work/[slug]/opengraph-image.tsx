import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ogColors } from "@/data/og";
import { company } from "@/data/site";
import { getEntries, getEntry } from "@/lib/content";

export const alt = "Case study by Centumlogics";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => getEntries("work").map((e) => ({ slug: e.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry("work", (await params).slug);
  if (entry?.ogImage) {
    const file = path.join(process.cwd(), "public", entry.ogImage);
    if (fs.existsSync(file)) return new Response(new Uint8Array(fs.readFileSync(file)), { headers: { "content-type": contentType } });
  }
  if (entry?.phoneThumb) {
    const screen = `data:image/jpeg;base64,${fs.readFileSync(path.join(process.cwd(), "public", entry.phoneThumb)).toString("base64")}`;
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "space-between", padding: "0 80px", background: ogColors.background, backgroundImage: `radial-gradient(circle at 85% 20%, ${ogColors.glow}, transparent 55%)`, color: ogColors.foreground }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 660 }}>
            <div style={{ display: "flex", fontSize: 28, color: ogColors.accent }}>MOBILE APP CASE STUDY</div>
            <div style={{ display: "flex", fontSize: 62, fontWeight: 700, lineHeight: 1.15, marginTop: 24 }}>{entry.title}</div>
            <div style={{ display: "flex", fontSize: 32, color: ogColors.muted, marginTop: 36 }}>{company.name}</div>
          </div>
          <div style={{ display: "flex", marginTop: 50, width: 320, height: 640, padding: 12, borderRadius: 52, background: ogColors.bezel }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders <img> */}
            <img src={screen} width={296} height={642} style={{ borderRadius: 40, objectFit: "cover" }} alt="" />
          </div>
        </div>
      ),
      size,
    );
  }
  const [name, ...rest] = (entry?.title ?? company.name).split(": ");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: ogColors.background, backgroundImage: `radial-gradient(circle at 90% 0%, ${ogColors.glow}, transparent 60%)`, color: ogColors.foreground }}>
        <div style={{ display: "flex", fontSize: 30, color: ogColors.accent, letterSpacing: 3 }}>
          {[entry?.category, entry?.subcategory].filter(Boolean).join("  |  ").toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>{name}</div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 24, color: ogColors.muted, lineHeight: 1.35 }}>{rest.join(": ")}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 36, fontWeight: 700 }}>
          <div style={{ display: "flex", width: 56, height: 8, borderRadius: 4, background: ogColors.accent, marginRight: 20 }} />
          {company.name}
        </div>
      </div>
    ),
    size,
  );
}
