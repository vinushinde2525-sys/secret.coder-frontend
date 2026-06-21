import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Floating flat "card" planes drifting in depth — echoes a floating-cards/grid mood
function FloatingCard({ position, rotation, color, w = 0.9, h = 0.6 }) {
  return (
    <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.7}>
      <mesh position={position} rotation={rotation}>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial color={color} transparent opacity={0.14} roughness={0.15} metalness={0.4} transmission={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={position} rotation={rotation}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} wireframe side={THREE.DoubleSide} />
      </mesh>
    </Float>
  )
}

function GridParticles() {
  const count = 90
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1
    }
    return arr
  }, [])
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.018 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#a5b4fc" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function CoursesScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.35} />
      <pointLight position={[-2, 1.5, 1]} intensity={0.9} color="#6366f1" distance={9} />
      <pointLight position={[2.5, -1, 1]} intensity={0.8} color="#8b5cf6" distance={9} />

      <GridParticles />

      <FloatingCard position={[-3, 1.3, -2.5]} rotation={[0, 0.25, 0.04]} color="#818cf8" />
      <FloatingCard position={[3, -0.8, -3]} rotation={[0, -0.3, -0.05]} color="#a78bfa" />
      <FloatingCard position={[1.6, 1.7, -3.5]} rotation={[0.1, -0.15, 0.06]} color="#6366f1" w={0.7} h={0.5} />
      <FloatingCard position={[-1.8, -1.6, -3]} rotation={[-0.05, 0.2, -0.03]} color="#c4b5fd" w={0.75} h={0.5} />
    </Canvas>
  )
}
