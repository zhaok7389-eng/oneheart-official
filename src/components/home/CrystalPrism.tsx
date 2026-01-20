'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function GlowingPrism() {
  const groupRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.25;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.15;
    }
    if (prismRef.current) {
      prismRef.current.rotation.z = t * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Prism - Purple Glass */}
      <mesh ref={prismRef} scale={2.5}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.3}
          roughness={0.1}
          transparent
          opacity={0.7}
          emissive="#7c3aed"
          emissiveIntensity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Outer Glow Frame */}
      <mesh scale={2.6}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#e879f9"
          wireframe
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Middle Wireframe */}
      <mesh scale={1.8}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#c084fc"
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Inner Wireframe */}
      <mesh scale={1.0}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Center Glow Sphere */}
      <mesh scale={0.25}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#f0abfc" />
      </mesh>

      {/* Multiple Inner Lights */}
      <pointLight intensity={5} color="#c084fc" distance={10} />
      <pointLight position={[1, 1, 1]} intensity={2} color="#38bdf8" distance={6} />
      <pointLight position={[-1, -1, 1]} intensity={2} color="#e879f9" distance={6} />
    </group>
  );
}

function FloatingParticles() {
  const particles = [
    { pos: [3, 2, -1], scale: 0.08, color: '#e879f9' },
    { pos: [-2, 3, 1], scale: 0.05, color: '#c084fc' },
    { pos: [2, -2, 2], scale: 0.06, color: '#38bdf8' },
    { pos: [-3, -1, -2], scale: 0.04, color: '#a78bfa' },
    { pos: [1, 3, 2], scale: 0.07, color: '#f0abfc' },
    { pos: [-2, -3, 1], scale: 0.05, color: '#818cf8' },
    { pos: [3, 0, -2], scale: 0.06, color: '#c084fc' },
    { pos: [-1, 2, 3], scale: 0.04, color: '#e879f9' },
  ];

  return (
    <group>
      {particles.map((p, i) => (
        <mesh key={i} position={p.pos as [number, number, number]} scale={p.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, 5, 5]} intensity={1} color="#a855f7" />
      <pointLight position={[5, -5, 5]} intensity={0.8} color="#38bdf8" />
      <pointLight position={[0, 5, -5]} intensity={0.6} color="#e879f9" />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <GlowingPrism />
      </Float>

      <FloatingParticles />
    </>
  );
}

export default function CrystalPrism() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '500px' }}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
