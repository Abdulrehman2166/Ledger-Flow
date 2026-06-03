import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion } from 'framer-motion';

const SpinningLogo = () => {
  const group = useRef();
  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 1.8;
      group.current.rotation.x += delta * 0.4;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.6}>
        <mesh>
          <octahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.6}
            wireframe
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.02, 16, 64]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.5} />
      </mesh>
    </group>
  );
};

const LoadingScene3D = ({ message = 'Initializing LedgerFlow...' }) => (
  <motion.div
    className="loading-scene-3d"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }} dpr={[1, 1.5]}>
      <color attach="background" args={['#0a0b0d']} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} color="#f59e0b" intensity={1} />
      <SpinningLogo />
    </Canvas>
    <div className="loading-scene-overlay">
      <p className="loading-scene-message font-mono text-amber-400 text-xs tracking-[0.25em] uppercase">
        {message}
      </p>
      <motion.div
        className="loading-scene-bar"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  </motion.div>
);

export default LoadingScene3D;
