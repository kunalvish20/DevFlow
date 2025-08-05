import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

// Single glossy cube component
const Cube = ({ position, delay }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Animate Y position to create wave
    meshRef.current.position.y = Math.sin(t * 2 + delay) * 1;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhysicalMaterial
        color="#00ccff"
        metalness={0.6}
        roughness={0.1}
        clearcoat={1}
        clearcoatRoughness={0}
      />
    </mesh>
  );
};

// Generate a grid of cubes
const CubeWave = () => {
  const cubes = [];
  const rows = 5;
  const cols = 15;
  const spacing = 1.5;

  for (let x = 0; x < cols; x++) {
    for (let z = 0; z < rows; z++) {
      const posX = (x - cols / 2) * spacing;
      const posZ = (z - rows / 2) * spacing;
      const delay = x * 0.3 + z * 0.2;
      cubes.push(
        <Cube key={`${x}-${z}`} position={[posX, 0, posZ]} delay={delay} />
      );
    }
  }

  return <>{cubes}</>;
};

// Main Canvas
const WaveCubes = () => {
  return (
    <Canvas camera={{ position: [0, 10, 25], fov: 50 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <CubeWave />
      {/* Optional environment for realistic reflection */}
      <Environment preset="city" />
    </Canvas>
  );
};

export default WaveCubes;
