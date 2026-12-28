"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function LensModel() {
  const group = useRef(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const targetX = state.pointer.y * 0.22;
    const targetY = state.pointer.x * 0.25;
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 4);
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 4);
    group.current.rotation.z += delta * 0.08;
  });

  return (
    <group ref={group} rotation={[0.12, -0.2, 0.08]}>
      <mesh scale={[1, 1, 0.12]}>
        <sphereGeometry args={[0.76, 64, 48]} />
        <meshPhysicalMaterial color="#c8dfe8" transparent opacity={0.2} roughness={0.08} metalness={0} transmission={0.82} thickness={0.08} clearcoat={0.8} />
      </mesh>
    </group>
  );
}

export default function Lens3DAccent() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 35 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      aria-label="Interactive 3D optical lens"
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 2, 3]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-2, -1, 2]} intensity={0.8} color="#9bc5d5" />
      <LensModel />
    </Canvas>
  );
}
