// Licensed 3D models (GLB) for device mockups. Files live in public/models/, credits in public/models/CREDITS.md.
// Usage: const iphone = useGLB("models/iphone15promax.glb"); render <Stage3D> only when it is loaded (R3F doesn't
// redraw after a late state change), then <GLBDevice gltf={iphone} screenNode="xXDHkMplTIDAXLN" screen={tex} ... />.
import React, { useMemo, useState } from "react";
import * as THREE from "three";
import type {} from "@react-three/fiber";
import { GLTFLoader, GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { continueRender, delayRender, staticFile } from "remotion";

const cache: Record<string, GLTF> = {};
export const useGLB = (file: string) => {
  const [g, setG] = useState<GLTF | null>(cache[file] ?? null);
  const [h] = useState(() => (cache[file] ? null : delayRender(`glb ${file}`, { timeoutInMilliseconds: 120000 })));
  React.useEffect(() => {
    if (h === null) return;
    const draco = new DRACOLoader(); draco.setDecoderPath(staticFile("draco/"));
    const loader = new GLTFLoader(); loader.setDRACOLoader(draco);
    loader.load(staticFile(file), (gl) => { cache[file] = gl; setG(gl); requestAnimationFrame(() => continueRender(h)); },
      undefined, (e) => { console.error(e); continueRender(h); });
  }, [file, h]);
  return g;
};

// A loaded device model, normalised to `height` world units and centred. The screen mesh (by node name) shows `screen`.
// `tint` recolours the body materials except those listed in `keep` (lenses, glass, screen…).
export const GLBDevice: React.FC<{ gltf: GLTF; screenNode?: string; screen?: THREE.Texture | null; height?: number; tint?: string; keep?: string[]; hide?: string[]; hinge?: { node: string; angle: number };
  position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }> =
  ({ gltf, screenNode, screen, height = 4, tint, keep = [], hide = [], hinge, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
    const { obj, k } = useMemo(() => {
      const obj = gltf.scene.clone(true);
      obj.traverse((o: any) => {
        if (!o.isMesh) return;
        o.castShadow = true;
        if (Array.isArray(o.material)) return;
        o.material = o.material.clone();
        if (tint && !keep.includes(o.material.name)) o.material.color = new THREE.Color(tint);
      });
      const box = new THREE.Box3().setFromObject(obj); const size = new THREE.Vector3(); const c = new THREE.Vector3();
      box.getSize(size); box.getCenter(c); obj.position.sub(c);
      // hide meshes by node name (brand logos: find them with the GLBInspect lab composition)
      for (const n of hide) { const o = obj.getObjectByName(n); if (o) o.visible = false; }
      return { obj, k: height / Math.max(size.y, 1e-6) };
    }, [gltf, tint, height]);
    useMemo(() => {
      if (!screenNode) return;
      const m = obj.getObjectByName(screenNode) as THREE.Mesh | undefined;
      if (m) { m.material = new THREE.MeshBasicMaterial({ map: screen ?? null, color: screen ? "#ffffff" : "#050507", toneMapped: false }); }
    }, [obj, screenNode, screen]);
    if (hinge) { const h = obj.getObjectByName(hinge.node); if (h) h.rotation.x = hinge.angle; }
    return <group position={position} rotation={rotation} scale={scale * k}><primitive object={obj} /></group>;
  };
