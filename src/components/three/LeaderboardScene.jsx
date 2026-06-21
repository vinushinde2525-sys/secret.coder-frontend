import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Glowing circular "podium platform" beneath the rankings — amber/gold glow for trophy mood
function GlowPlatform() {
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * 0.04 })
  return (
    <group position={[0, -2.4, -3]} rotation={[Math.PI / 2.3, 0, 0]}>
      <mesh ref={ref}>
        <ringGeometry args={[1.6, 3.2, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <ringGeometry args={[2.0, 2.05, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function FloatingTrophy({ position, color, scale }) {
  return (
    <Float speed={1} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh position={position}>
        <octahedronGeometry args={[scale, 0]} />
        <MeshDistortMaterial color={color} distort={0.15} speed={1.5} roughness={0.2} metalness={0.85} />
      </mesh>
    </Float>
  )
}

function Sparkles() {
  const count = 100
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1
    }
    return arr
  }, [])
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.025 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#fde68a" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function LeaderboardScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, -2, 1]} intensity={1.3} color="#f59e0b" distance={9} />
      <pointLight position={[-3, 2, 2]} intensity={0.5} color="#6366f1" />
      <pointLight position={[3, 1, 1]} intensity={0.5} color="#8b5cf6" />

      <Sparkles />
      <GlowPlatform />

      <FloatingTrophy position={[-3, 1.6, -3]} color="#fbbf24" scale={0.3} />
      <FloatingTrophy position={[3.2, 1.2, -3.5]} color="#a78bfa" scale={0.22} />
      <FloatingTrophy position={[2.6, -2.4, -4]} color="#6366f1" scale={0.26} />
    </Canvas>
  )
}
