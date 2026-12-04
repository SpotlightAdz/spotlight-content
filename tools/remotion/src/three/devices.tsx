// Real 3D device mockups (React Three Fiber). Generic modern devices, no brand logos or exact product replicas:
// FlagshipPhone (pill cutout, metal frame, camera island), AndroidPhone (punch-hole, flat sides, camera bar),
// Laptop (opens on its hinge), Monitor (desktop all-in-one on a stand).
// Every screen takes a THREE.Texture from useCanvasTexture (draw any UI, Arabic included, per frame).
// Spin/float them with the group props; put them inside <Stage3D>.
import React, { useMemo } from "react";
import * as THREE from "three";
import type {} from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { gloss } from "./kit3d";

type V3 = [number, number, number];
type G = { position?: V3; rotation?: V3; scale?: number };

const metal = (c: string, rough = 0.28) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.9, roughness: rough, clearcoat: 0.6, clearcoatRoughness: 0.2 });
const glassBlack = () => new THREE.MeshPhysicalMaterial({ color: "#050507", metalness: 0, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03 });
const frosted = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.1, roughness: 0.55, clearcoat: 0.3 });

// Screen plane with a thin black border inside the glass. A glossy overlay adds the reflection.
const Screen: React.FC<{ w: number; h: number; z: number; map?: THREE.Texture | null; radius?: number }> = ({ w, h, z, map }) => (
  <group position={[0, 0, z]}>
    <mesh><planeGeometry args={[w, h]} /><meshBasicMaterial map={map ?? undefined} color={map ? "#ffffff" : "#0b0b10"} toneMapped={false} /></mesh>
    <mesh position={[0, 0, 0.002]}><planeGeometry args={[w, h]} />
      <meshPhysicalMaterial transparent opacity={0.12} roughness={0.02} metalness={0} clearcoat={1} color="#ffffff" /></mesh>
  </group>
);

const Lens: React.FC<{ p: V3; r: number }> = ({ p, r }) => (
  <group position={p} rotation={[Math.PI / 2, 0, 0]}>
    <mesh material={metal("#2a2a30", 0.2)}><cylinderGeometry args={[r, r, 0.05, 48]} /></mesh>
    <mesh position={[0, 0.026, 0]} material={glassBlack()}><cylinderGeometry args={[r * 0.72, r * 0.72, 0.01, 48]} /></mesh>
    <mesh position={[0, 0.032, 0]}><cylinderGeometry args={[r * 0.28, r * 0.28, 0.005, 32]} /><meshBasicMaterial color="#1b2a44" /></mesh>
  </group>
);

// ---------- flagship phone: rounded metal frame, glass back, pill cutout, square camera island ----------
export const FlagshipPhone: React.FC<G & { screen?: THREE.Texture | null; frame?: string; back?: string }> =
  ({ screen, frame = "#B9B4AE", back = "#2C2A31", position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
    const W = 1.86, H = 3.86, D = 0.2;
    const body = useMemo(() => new RoundedBoxGeometry(W, H, D, 10, 0.27), []);
    const island = useMemo(() => new RoundedBoxGeometry(0.86, 0.86, 0.06, 6, 0.2), []);
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh geometry={body} material={metal(frame)} castShadow />
        <mesh position={[0, 0, D / 2 + 0.001]}><planeGeometry args={[W - 0.08, H - 0.08]} /><primitive object={glassBlack()} attach="material" /></mesh>
        <Screen w={W - 0.2} h={H - 0.2} z={D / 2 + 0.004} map={screen} />
        <mesh position={[0, H / 2 - 0.24, D / 2 + 0.008]}><capsuleGeometry args={[0.075, 0.34, 4, 16]} /><meshBasicMaterial color="#000" /></mesh>
        {/* back */}
        <mesh position={[0, 0, -D / 2 - 0.001]} rotation={[0, Math.PI, 0]}><planeGeometry args={[W - 0.1, H - 0.1]} /><primitive object={frosted(back)} attach="material" /></mesh>
        <group position={[-0.42, H / 2 - 0.62, -D / 2 - 0.03]} rotation={[0, Math.PI, 0]}>
          <mesh geometry={island} material={frosted(back)} />
          <Lens p={[-0.18, 0.18, 0.04]} r={0.15} />
          <Lens p={[-0.18, -0.18, 0.04]} r={0.15} />
          <mesh position={[0.2, 0.18, 0.035]}><circleGeometry args={[0.05, 24]} /><meshBasicMaterial color="#f3e9d2" /></mesh>
        </group>
        {/* side buttons */}
        <mesh position={[W / 2 + 0.01, 0.6, 0]} material={metal(frame)}><boxGeometry args={[0.03, 0.5, 0.07]} /></mesh>
        <mesh position={[-W / 2 - 0.01, 0.85, 0]} material={metal(frame)}><boxGeometry args={[0.03, 0.3, 0.07]} /></mesh>
        <mesh position={[-W / 2 - 0.01, 0.4, 0]} material={metal(frame)}><boxGeometry args={[0.03, 0.3, 0.07]} /></mesh>
      </group>
    );
  };

// ---------- android phone: flatter, squarer corners, centred punch-hole, horizontal camera bar ----------
export const AndroidPhone: React.FC<G & { screen?: THREE.Texture | null; frame?: string; back?: string }> =
  ({ screen, frame = "#3B3E46", back = "#DCE3EA", position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
    const W = 1.8, H = 3.95, D = 0.18;
    const body = useMemo(() => new RoundedBoxGeometry(W, H, D, 8, 0.16), []);
    const bar = useMemo(() => new RoundedBoxGeometry(W - 0.2, 0.5, 0.06, 6, 0.2), []);
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh geometry={body} material={metal(frame, 0.35)} castShadow />
        <mesh position={[0, 0, D / 2 + 0.001]}><planeGeometry args={[W - 0.05, H - 0.05]} /><primitive object={glassBlack()} attach="material" /></mesh>
        <Screen w={W - 0.14} h={H - 0.14} z={D / 2 + 0.004} map={screen} />
        <mesh position={[0, H / 2 - 0.2, D / 2 + 0.008]}><circleGeometry args={[0.055, 32]} /><meshBasicMaterial color="#000" /></mesh>
        <mesh position={[0, 0, -D / 2 - 0.001]} rotation={[0, Math.PI, 0]}><planeGeometry args={[W - 0.06, H - 0.06]} /><primitive object={gloss(back, { roughness: 0.2 })} attach="material" /></mesh>
        <group position={[0, H / 2 - 0.55, -D / 2 - 0.03]} rotation={[0, Math.PI, 0]}>
          <mesh geometry={bar} material={metal("#22242a", 0.3)} />
          <Lens p={[-0.45, 0, 0.04]} r={0.14} />
          <Lens p={[-0.05, 0, 0.04]} r={0.14} />
          <Lens p={[0.35, 0, 0.04]} r={0.11} />
        </group>
        <mesh position={[W / 2 + 0.01, 0.7, 0]} material={metal(frame)}><boxGeometry args={[0.03, 0.55, 0.06]} /></mesh>
      </group>
    );
  };

// ---------- laptop: base with keyboard + trackpad, lid on a hinge (open 0 = closed, 1 = fully open ~110°) ----------
export const Laptop: React.FC<G & { screen?: THREE.Texture | null; open?: number; color?: string }> =
  ({ screen, open = 1, color = "#C9CCD1", position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
    const W = 4.2, Dp = 2.9, T = 0.1;
    const base = useMemo(() => new RoundedBoxGeometry(W, T, Dp, 6, 0.05), []);
    const lid = useMemo(() => new RoundedBoxGeometry(W, 2.75, 0.06, 6, 0.04), []);
    const keys = useMemo(() => {
      const k: V3[] = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) k.push([-1.68 + c * 0.28, 0, -1.22 + r * 0.27]); return k;
    }, []);
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh geometry={base} material={metal(color, 0.35)} castShadow />
        {keys.map((p, i) => <mesh key={i} position={[p[0], T / 2 + 0.006, p[2]]}><boxGeometry args={[0.23, 0.012, 0.22]} /><meshStandardMaterial color="#1c1c20" roughness={0.6} /></mesh>)}
        <mesh position={[0, T / 2 + 0.003, 0.82]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.6, 0.9]} /><meshPhysicalMaterial color={color} metalness={0.6} roughness={0.15} clearcoat={1} /></mesh>
        {/* lid pivots on the back edge of the base */}
        <group position={[0, T / 2, -Dp / 2]} rotation={[Math.PI / 2 - open * 1.92, 0, 0]}>
          <group position={[0, 1.375, 0]}>
            <mesh geometry={lid} material={metal(color, 0.35)} castShadow />
            <mesh position={[0, 0, 0.031]}><planeGeometry args={[W - 0.06, 2.7]} /><primitive object={glassBlack()} attach="material" /></mesh>
            <Screen w={W - 0.3} h={2.45} z={0.034} map={screen} />
          </group>
        </group>
      </group>
    );
  };

// ---------- desktop monitor / all-in-one on a stand ----------
export const Monitor: React.FC<G & { screen?: THREE.Texture | null; color?: string }> =
  ({ screen, color = "#D7D9DD", position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
    const W = 5.2, H = 3.1;
    const panel = useMemo(() => new RoundedBoxGeometry(W, H, 0.12, 6, 0.08), []);
    const chin = useMemo(() => new RoundedBoxGeometry(W, 0.45, 0.12, 6, 0.08), []);
    return (
      <group position={position} rotation={rotation} scale={scale}>
        <mesh geometry={panel} material={metal(color, 0.3)} castShadow />
        <mesh position={[0, -H / 2 - 0.2, 0]} geometry={chin} material={metal(color, 0.3)} />
        <mesh position={[0, 0.02, 0.061]}><planeGeometry args={[W - 0.06, H - 0.06]} /><primitive object={glassBlack()} attach="material" /></mesh>
        <Screen w={W - 0.26} h={H - 0.26} z={0.064} map={screen} />
        <mesh position={[0, -H / 2 - 0.95, -0.35]} rotation={[-0.18, 0, 0]} material={metal(color, 0.3)}><boxGeometry args={[1.1, 1.4, 0.08]} /></mesh>
        <mesh position={[0, -H / 2 - 1.66, -0.2]} material={metal(color, 0.3)}><boxGeometry args={[1.8, 0.06, 1.1]} /></mesh>
      </group>
    );
  };
