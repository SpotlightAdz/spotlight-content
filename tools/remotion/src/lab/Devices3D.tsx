// Lab: the four 3D device mockups with live screens, spinning. <Devices3D />
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type {} from "@react-three/fiber";
import { useFonts, Grain, AR } from "../brand";
import { Stage3D, Floor, useCanvasTexture } from "../three/kit3d";
import { FlagshipPhone, AndroidPhone, Laptop, Monitor } from "../three/devices";

const ui = (title: string, accent: string) => (ctx: CanvasRenderingContext2D, f: number) => {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#FFF4EA"); g.addColorStop(1, "#F2E3F7");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.direction = "rtl"; ctx.textAlign = "right"; ctx.fillStyle = "#1A1222";
  ctx.font = `700 ${Math.round(W * 0.075)}px Readex`; ctx.fillText(title, W * 0.92, H * 0.14);
  for (let i = 0; i < 4; i++) {
    const p = Math.min(1, Math.max(0, (f - i * 8) / 12));
    ctx.globalAlpha = p; ctx.fillStyle = i === 0 ? accent : "#ffffff";
    (ctx as any).roundRect(W * 0.08, H * (0.22 + i * 0.17), W * 0.84 * p, H * 0.13, W * 0.04); ctx.fill();
    ctx.globalAlpha = 1;
  }
};

export const Devices3D: React.FC = () => {
  useFonts();
  const f = useCurrentFrame(); const t = f / 30;
  const s1 = useCanvasTexture(720, 1480, ui("الكوموندات", "#FF2D7A"));
  const s2 = useCanvasTexture(720, 1480, ui("الحجز", "#7B3CF2"));
  const s3 = useCanvasTexture(1600, 960, ui("داشبورد المبيعات", "#FFB800"));
  const s4 = useCanvasTexture(1600, 960, ui("المتجر", "#22D3EE"));
  const open = interpolate(f, [0, 45], [0.15, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 35%, #FFF8F0 0%, #F6EADF 55%, #EBD9C9 100%)" }}>
      <Stage3D camZ={16} fov={34} shadows>
        <Floor y={-5.6} opacity={0.18} />
        <Monitor screen={s4} position={[0, 3.3, -2]} rotation={[0, Math.sin(t * 0.6) * 0.25, 0]} scale={0.8} />
        <Laptop screen={s3} open={open} position={[0, -0.2, 0]} rotation={[0.35, -0.4 + t * 0.15, 0]} scale={0.75} />
        <FlagshipPhone screen={s1} position={[-1.65, -3.6, 1.2]} rotation={[0.1, t * 1.2, 0.05]} scale={0.62} />
        <AndroidPhone screen={s2} position={[1.65, -3.6, 1.2]} rotation={[0.1, -t * 1.2 + 0.4, -0.05]} scale={0.62} />
      </Stage3D>
      <div dir="rtl" style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 64, color: "#1A1222" }}>أجهزة 3D</div>
      <Grain o={0.04} />
    </AbsoluteFill>
  );
};
