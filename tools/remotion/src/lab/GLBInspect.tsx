// Lab: list a GLB's meshes (name, material, colour, bbox centre/size) as text, to find screen/logo meshes.
import React from "react";
import { AbsoluteFill } from "remotion";
import * as THREE from "three";
import { useGLB } from "../three/models";
export const GLBInspect: React.FC<{ file: string }> = ({ file }) => {
  const g = useGLB(file);
  if (!g) return null;
  const all = new THREE.Box3().setFromObject(g.scene); const S = new THREE.Vector3(); const C = new THREE.Vector3(); all.getSize(S); all.getCenter(C);
  const rows: string[] = [];
  g.scene.traverse((o: any) => {
    if (!o.isMesh) return;
    const b = new THREE.Box3().setFromObject(o); const s = new THREE.Vector3(); const c = new THREE.Vector3(); b.getSize(s); b.getCenter(c);
    const n = (v: THREE.Vector3, d: THREE.Vector3) => [((v.x) / d.x).toFixed(2), ((v.y) / d.y).toFixed(2), ((v.z) / d.z).toFixed(2)].join(",");
    rows.push(`${o.name} | ${o.material?.name} #${o.material?.color?.getHexString?.()} map:${o.material?.map ? 1 : 0} | c ${n(c.clone().sub(C), S)} | s ${n(s, S)}`);
  });
  return <AbsoluteFill style={{ background: "#fff", padding: 20, fontFamily: "monospace", fontSize: 22, lineHeight: 1.25, color: "#000" }}>
    <div>size {S.x.toFixed(3)} {S.y.toFixed(3)} {S.z.toFixed(3)} · {rows.length} meshes</div>{rows.map((r, i) => <div key={i}>{r}</div>)}</AbsoluteFill>;
};
