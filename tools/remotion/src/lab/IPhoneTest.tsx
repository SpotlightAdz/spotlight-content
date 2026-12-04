// Lab: licensed iPhone 15 Pro Max model (polyman, CC BY 4.0) with a live Arabic screen, spinning.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type {} from "@react-three/fiber";
import { useFonts, Grain } from "../brand";
import { Stage3D, Floor, useCanvasTexture } from "../three/kit3d";
import { useGLB, GLBDevice } from "../three/models";

const ui = (ctx: CanvasRenderingContext2D, f: number) => {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#FFE7D6"); g.addColorStop(1, "#F1DDF7");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.direction = "rtl"; ctx.textAlign = "right"; ctx.fillStyle = "#1A1222";
  ctx.font = `700 ${Math.round(W * 0.09)}px Readex`; ctx.fillText("الكوموندات", W * 0.9, H * 0.16);
  for (let i = 0; i < 4; i++) {
    const p = Math.min(1, Math.max(0, (f - i * 8) / 12));
    ctx.globalAlpha = p; ctx.fillStyle = i === 0 ? "#FF2D7A" : "#ffffff";
    (ctx as any).roundRect(W * 0.08, H * (0.24 + i * 0.16), W * 0.84 * p, H * 0.12, W * 0.05); ctx.fill(); ctx.globalAlpha = 1;
  }
};

export const IPhoneTest: React.FC = () => {
  useFonts();
  const f = useCurrentFrame(); const t = f / 30;
  const iphone = useGLB("models/iphone15promax.glb");
  const screen = useCanvasTexture(860, 1860, ui);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 35%, #FFF8F0 0%, #F6EADF 55%, #EBD9C9 100%)" }}>
      {iphone && <Stage3D camZ={12} fov={30} shadows>
        <Floor y={-3.2} opacity={0.18} />
        <GLBDevice gltf={iphone} screenNode="xXDHkMplTIDAXLN" hide={["IykfmVvLplTsTEW"]} screen={screen} height={5} rotation={[0.08, Math.PI + Math.sin(t * 0.9) * 0.5 + (f > 90 ? (f - 90) / 30 * 2.6 : 0), 0.04]} />
      </Stage3D>}
      <Grain o={0.04} />
    </AbsoluteFill>
  );
};
