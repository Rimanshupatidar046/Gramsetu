import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function NeuralBridge() {
  const group = useRef<THREE.Group>(null!);
  const geometryRef = useRef<THREE.BufferGeometry>(null!);
  
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
       const x = (i / 10 - 1) * 6;
       const y = Math.sin(i * 0.5) * 0.5;
       pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, []);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  const line = useMemo(() => {
    return new THREE.Line(geometry);
  }, [geometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.2) * 0.2;
    }
    // Morph line
    const positions = geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < points.length; i++) {
      const ix = i * 3;
      positions[ix + 1] = Math.sin(t * 2 + i * 0.5) * 0.5;
    }
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group}>
      {/* Connecting Bridge */}
      <primitive object={line}>
        <lineBasicMaterial color="#1FA971" transparent opacity={0.5} />
      </primitive>

      {/* Endpoint Nodes */}
      <Float speed={2} rotationIntensity={0.5}>
        <mesh position={[-6, 0, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color="#1FA971" emissive="#1FA971" emissiveIntensity={2} />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={0.5}>
        <mesh position={[6, 0, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={2} />
        </mesh>
      </Float>

      <Sparkles count={100} scale={12} size={2} speed={0.5} color="#1FA971" />
    </group>
  );
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#1FA971" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <NeuralBridge />

      <Environment preset="night" />
    </>
  );
}

export default function Handshake3D() {
  return (
    <div className="w-full h-full min-h-[500px]">
      <Canvas shadows dpr={[1, 2]}>
        <Scene />
      </Canvas>
    </div>
  );
}
