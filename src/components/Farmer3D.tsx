import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, Sphere, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import { MotionValue } from 'motion/react';
import * as THREE from 'three';

function NetworkIntelligence({ progress }: { progress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null!);
  const nodesRef = useRef<THREE.Group>(null!);
  
  // Generate stable random positions for nodes
  const nodes = useMemo(() => {
    return Array.from({ length: 6 }).map(() => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2
      ),
      size: Math.random() * 0.2 + 0.1,
      speed: Math.random() * 0.5 + 0.2
    }));
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scrollVal = progress.get();
    
    // Path movement: move from right to left as we scroll
    const targetX = 10 - (scrollVal * 20); 
    const targetY = Math.sin(scrollVal * Math.PI) * 3; 
    const targetZ = Math.sin(t * 0.5) * 2;

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.05);

    // Dynamic rotation of the whole system
    groupRef.current.rotation.y = t * 0.2 + scrollVal * Math.PI;
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.2;

    // Pulse nodes
    if (nodesRef.current) {
      nodesRef.current.rotation.y = -t * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Intelligence Core */}
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <Sphere args={[1.2, 64, 64]}>
          <MeshDistortMaterial
            color="#1FA971"
            speed={3}
            distort={0.4}
            radius={1}
            emissive="#1FA971"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
        <Sparkles count={40} scale={3} size={2} speed={0.4} color="#1FA971" />
      </Float>

      {/* Orbiting Service Nodes */}
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <mesh key={i} position={node.position}>
            <sphereGeometry args={[node.size, 32, 32]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#ffffff" 
              emissiveIntensity={2}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Connection Glow */}
      <mesh>
        <sphereGeometry args={[4, 32, 32]} />
        <meshStandardMaterial 
          color="#1FA971" 
          transparent 
          opacity={0.05} 
          side={THREE.BackSide} 
        />
      </mesh>
    </group>
  );
}

export default function Farmer3D({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 12], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#1FA971" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
        <spotLight position={[0, 15, 0]} angle={0.3} penumbra={1} intensity={2} color="#1FA971" />
        
        <NetworkIntelligence progress={progress} />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
