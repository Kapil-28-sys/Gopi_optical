"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMemo, useRef } from "react";
import { Shape, Path, ShapeGeometry } from "three";
import { useReducedMotion } from "motion/react";

function makeRimGeometry() {
  const frame = new Shape();
  frame.moveTo(-0.48, 0.15);
  frame.bezierCurveTo(-0.5, 0.31, -0.39, 0.39, -0.2, 0.39);
  frame.lineTo(0.2, 0.39);
  frame.bezierCurveTo(0.42, 0.39, 0.51, 0.29, 0.51, 0.1);
  frame.lineTo(0.47, -0.2);
  frame.bezierCurveTo(0.45, -0.34, 0.34, -0.39, 0.16, -0.39);
  frame.lineTo(-0.19, -0.39);
  frame.bezierCurveTo(-0.41, -0.39, -0.49, -0.28, -0.49, -0.08);
  frame.closePath();

  const opening = new Path();
  opening.moveTo(-0.37, 0.12);
  opening.bezierCurveTo(-0.37, 0.24, -0.27, 0.28, -0.14, 0.28);
  opening.lineTo(0.18, 0.28);
  opening.bezierCurveTo(0.33, 0.28, 0.4, 0.21, 0.39, 0.08);
  opening.lineTo(0.36, -0.17);
  opening.bezierCurveTo(0.35, -0.25, 0.26, -0.28, 0.13, -0.28);
  opening.lineTo(-0.15, -0.28);
  opening.bezierCurveTo(-0.29, -0.28, -0.37, -0.2, -0.37, -0.08);
  opening.closePath();
  frame.holes.push(opening);

  const geometry = new ShapeGeometry(frame, 28);
  geometry.computeVertexNormals();
  return geometry;
}

function EyewearModel({ assemblyRef, tinted }) {
  const rotationRef = useRef(null);
  const frontRef = useRef(null);
  const lensesRef = useRef(null);
  const templesRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const rimGeometry = useMemo(() => makeRimGeometry(), []);
  const lensGeometry = useMemo(() => {
    const lens = new Shape();
    lens.absellipse(0, 0, 0.36, 0.255, 0, Math.PI * 2, false, 0);
    return new ShapeGeometry(lens, 36);
  }, []);

  useFrame((state, delta) => {
    if (!rotationRef.current || reduceMotion) return;
    const targetX = state.pointer.y * 0.22;
    const targetY = state.pointer.x * 0.34;
    rotationRef.current.rotation.x += (targetX - rotationRef.current.rotation.x) * Math.min(1, delta * 3.5);
    rotationRef.current.rotation.y += (targetY - rotationRef.current.rotation.y) * Math.min(1, delta * 3.5);
  });

  useGSAP(() => {
    if (!assemblyRef?.current || reduceMotion) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const assembly = gsap.timeline({
      scrollTrigger: {
        trigger: assemblyRef.current,
        start: "top 88%",
        end: "bottom 10%",
        toggleActions: "play none none none",
      },
    });
    assembly
      .fromTo(frontRef.current.position, { y: -0.16, z: -0.26 }, { y: 0, z: 0, duration: 0.85, ease: "power3.out" }, 0)
      .fromTo(lensesRef.current.position, { y: 0.2, z: 0.72 }, { y: 0, z: 0.12, duration: 0.95, ease: "power3.out" }, 0.08)
      .fromTo(templesRef.current.position, { y: -0.1, z: -0.62 }, { y: 0, z: -0.12, duration: 0.9, ease: "power3.out" }, 0.16);
    return () => assembly.scrollTrigger?.kill();
  }, { dependencies: [assemblyRef, reduceMotion] });

  return (
    <group ref={rotationRef} rotation={[0.04, -0.08, 0]}>
      <group ref={lensesRef} position={[0, 0, 0.12]}>
        {[-0.57, 0.57].map((x) => (
          <mesh key={x} geometry={lensGeometry} position={[x, 0, 0]}>
            <meshPhysicalMaterial color={tinted ? "#4e5a52" : "#c4d7d8"} transparent opacity={tinted ? 0.62 : 0.28} roughness={0.12} metalness={0.04} clearcoat={1} side={2} />
          </mesh>
        ))}
      </group>
      <group ref={frontRef}>
        {[-0.57, 0.57].map((x) => (
          <mesh key={x} geometry={rimGeometry} position={[x, 0, 0]}>
            <meshStandardMaterial color="#222522" metalness={0.58} roughness={0.28} />
          </mesh>
        ))}
        <mesh position={[0, 0.2, 0.015]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.24, 0.045, 0.065]} />
          <meshStandardMaterial color="#353630" metalness={0.68} roughness={0.24} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 1.075, 0.12, 0]}>
            <boxGeometry args={[0.08, 0.1, 0.09]} />
            <meshStandardMaterial color="#b9a06a" metalness={0.78} roughness={0.22} />
          </mesh>
        ))}
      </group>
      <group ref={templesRef} position={[0, 0, -0.12]}>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 1.08, 0.09, 0]}>
            <mesh position={[side * 0.39, 0, -0.16]} rotation={[0, side * 0.28, side * 0.02]}>
              <boxGeometry args={[0.78, 0.045, 0.055]} />
              <meshStandardMaterial color="#282a27" metalness={0.52} roughness={0.3} />
            </mesh>
            <mesh position={[side * 0.79, -0.04, -0.34]} rotation={[0, side * 0.18, side * 0.18]}>
              <boxGeometry args={[0.2, 0.052, 0.065]} />
              <meshStandardMaterial color="#20221f" metalness={0.38} roughness={0.34} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function EyewearViewer({ assemblyRef, tinted = false }) {
  return (
    <div className="eyewear-3d-viewer">
      <Canvas
        camera={{ position: [0, 0, 4.3], fov: 36 }}
        dpr={[1, 1.6]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        aria-label="Interactive three dimensional eyewear model. Move the pointer to rotate the frame."
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[2, 3, 4]} intensity={2.8} color="#fff7e8" />
        <pointLight position={[-3, -1, 2]} intensity={1.2} color="#9eafb0" />
        <EyewearModel assemblyRef={assemblyRef} tinted={tinted} />
      </Canvas>
    </div>
  );
}
