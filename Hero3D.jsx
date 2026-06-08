import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// FIX: The uploaded file had all JSX string props escaped with backslashes
// e.g.  attach=\"attributes-position\"  and  color=\"#06B6D4\"
// These are file-upload artifacts — JSX strings must use regular quotes.

/* Particle field — drifting neural cloud */
function Particles({ count = 1800 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      ref.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#06B6D4"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* Wireframe icosahedron — the AI core */
function NeuralCore() {
  const meshRef = useRef();
  const innerRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.18;
      meshRef.current.rotation.y += delta * 0.25;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.35;
      innerRef.current.rotation.z += delta * 0.2;
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.05;
      innerRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial color="#06B6D4" wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.2, 0]} />
        <meshBasicMaterial color="#EC4899" wireframe transparent opacity={0.65} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

/* Floating orbiting geometric shapes */
function FloatingShape({ position, color, geometry, speed = 1 }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.4 * speed;
      ref.current.rotation.y += delta * 0.6 * speed;
      ref.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      {geometry}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.6} />
    </mesh>
  );
}

function Scene() {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const x = state.mouse.x * 0.3;
      const y = state.mouse.y * 0.3;
      groupRef.current.rotation.y +=
        (x - groupRef.current.rotation.y) * 0.04;
      groupRef.current.rotation.x +=
        (-y - groupRef.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <Particles />
      <NeuralCore />
      <FloatingShape
        position={[3.2, 1.2, -1]}
        color="#FACC15"
        speed={0.8}
        geometry={<octahedronGeometry args={[0.35, 0]} />}
      />
      <FloatingShape
        position={[-3.4, -1, -1.5]}
        color="#EC4899"
        speed={1.1}
        geometry={<tetrahedronGeometry args={[0.4, 0]} />}
      />
      <FloatingShape
        position={[2.6, -1.8, 1]}
        color="#06B6D4"
        speed={0.95}
        geometry={<boxGeometry args={[0.4, 0.4, 0.4]} />}
      />
      <FloatingShape
        position={[-2.8, 1.6, 0.8]}
        color="#A78BFA"
        speed={0.7}
        geometry={<icosahedronGeometry args={[0.32, 0]} />}
      />
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.4} />
      <Scene />
    </Canvas>
  );
}