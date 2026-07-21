import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh, Group } from "three";

function SolidIcosa() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.25;
    ref.current.rotation.y = state.clock.elapsedTime * 0.35;
  });
  return (
    <Icosahedron ref={ref} args={[1.5, 1]}>
      <meshStandardMaterial
        color="#57D4C1"
        metalness={0.85}
        roughness={0.2}
        emissive="#0e5a52"
        emissiveIntensity={0.35}
        flatShading
      />
    </Icosahedron>
  );
}

function WireIcosa() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = -state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = -state.clock.elapsedTime * 0.2;
  });
  return (
    <group ref={ref}>
      <Icosahedron args={[1.85, 1]}>
        <meshBasicMaterial color="#73F3E0" wireframe transparent opacity={0.35} />
      </Icosahedron>
    </group>
  );
}

export function ThreeScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.3} color="#57D4C1" />
        <pointLight position={[-5, -5, -5]} intensity={0.9} color="#73F3E0" />
        <Float speed={1.4} rotationIntensity={0.9} floatIntensity={1.6}>
          <SolidIcosa />
        </Float>
        <Float speed={1} rotationIntensity={0.6} floatIntensity={1}>
          <WireIcosa />
        </Float>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
