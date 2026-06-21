import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

// Holographic floating panels — flat glassy rectangles drifting, echoing image 1's glass UI panel mood
function HoloPanel({ position, rotation, color, w = 1, h = 0.6 }) {
  return (
    <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.6}>
      <mesh position={position} rotation={rotation}>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.16}
          roughness={0.1}
          metalness={0.3}
          transmission={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={position} rotation={rotation}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color={color} transparent opacity={0.06} wireframe side={THREE.DoubleSide} />
      </mesh>
    </Float>
  )
}

function CenterGlow() {
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.1 })
  return (
    <Sphere ref={ref} args={[1, 64, 64]} position={[0, 0, -3.5]}>
      <MeshDistortMaterial color="#6366f1" emissive="#4f46e5" emissiveIntensity={0.5} distort={0.3} speed={1.2} roughness={0.3} metalness={0.7} transparent opacity={0.5} />
    </Sphere>
  )
}

function DriftParticles() {
  const count = 70
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1
    }
    return arr
  }, [])
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.018 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.028} color="#c4b5fd" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function ProfileScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.35} />
      <pointLight position={[-2, 1, 2]} intensity={1} color="#6366f1" distance={9} />
      <pointLight position={[2, -1, 1]} intensity={0.8} color="#ec4899" distance={9} />
      <pointLight position={[0, 2, 0]} intensity={0.5} color="#8b5cf6" />

      <DriftParticles />
      <CenterGlow />

      <HoloPanel position={[-2.6, 1.1, -2]} rotation={[0, 0.3, 0.05]} color="#818cf8" w={1.3} h={0.8} />
      <HoloPanel position={[2.8, -0.8, -2.5]} rotation={[0, -0.35, -0.05]} color="#ec4899" w={1.1} h={0.7} />
      <HoloPanel position={[1.8, 1.6, -3]} rotation={[0.1, -0.2, 0.08]} color="#a78bfa" w={0.9} h={0.55} />
    </Canvas>
  )
}
