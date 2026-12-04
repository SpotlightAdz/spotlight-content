// Lab: MacBook model (github.com/shahdinsalman23/react-macbookpro, MIT) with a live screen; lid opens on its hinge.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type {} from "@react-three/fiber";
import { useFonts, Grain } from "../brand";
import { Stage3D, Floor, useCanvasTexture } from "../three/kit3d";
import { useGLB, GLBDevice } from "../three/models";

const ui = (ctx: CanvasRenderingContext2D, f: number) => {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#FFF4EA"); g.addColorStop(1, "#F1DDF7");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.direction = "rtl"; ctx.textAlign = "right"; ctx.fillStyle = "#1A1222";
  ctx.font = `700 ${Math.round(H * 0.09)}px Readex`; ctx.fillText("داشبورد المبيعات", W * 0.93, H * 0.16);
  for (let i = 0; i < 6; i++) {
    const p = Math.min(1, Math.max(0, (f - 20 - i * 5) / 12)); const v = [0.35, 0.5, 0.42, 0.62, 0.55, 0.9][i];
    ctx.fillStyle = i === 5 ? "#FF2D7A" : "#d9cfe0"; ctx.fillRect(W * (0.1 + i * 0.13), H * (0.85 - 0.55 * v * p), W * 0.09, H * 0.55 * v * p);
  }
};

export const MacTest: React.FC<{ angle?: number }> = ({ angle }) => {
  useFonts();
  const f = useCurrentFrame(); const t = f / 30;
  const mac = useGLB("models/macbook.glb");
  const screen = useCanvasTexture(1600, 1000, ui);
  const a = angle ?? interpolate(f, [8, 55], [2.9, Math.PI / 2 - 0.15], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 35%, #FFF8F0 0%, #F6EADF 55%, #EBD9C9 100%)" }}>
      {mac && <Stage3D camZ={12} fov={30} shadows>
        <Floor y={-1.3} opacity={0.18} />
        <GLBDevice gltf={mac} screenNode="matte" screen={screen} height={1.9} hinge={{ node: "screen", angle: a }} rotation={[0.3, -0.55 + t * 0.14, 0]} />
      </Stage3D>}
      <Grain o={0.04} />
    </AbsoluteFill>
  );
};
