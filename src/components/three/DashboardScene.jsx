import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'

// Soft ambient glowing orbs drifting behind glass dashboard cards —
// echoes reference image 1's pink/blue/purple glow-through-glass mood
function GlowOrb({ position, color, scale, speed }) {
  return (
    <Float speed={speed} rotationIntensity={0.15} floatIntensity={0.6}>
      <Sphere args={[scale, 32, 32]} position={position}>
        <MeshDistortMaterial color={color} distort={0.35} speed={1} roughness={1} metalness={0} transparent opacity={0.35} />
      </Sphere>
    </Float>
  )
}

function DriftParticles() {
  const count = 60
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
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#c4b5fd" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function DashboardScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[-3, 2, 2]} intensity={1.2} color="#ec4899" distance={10} />
      <pointLight position={[3, -1, 1]} intensity={1.1} color="#6366f1" distance={10} />
      <pointLight position={[0, 3, -2]} intensity={0.6} color="#8b5cf6" />

      <DriftParticles />

      <GlowOrb position={[-3.5, 1.5, -3]} color="#ec4899" scale={1.4} speed={0.6} />
      <GlowOrb position={[3.4, -1.2, -3.5]} color="#6366f1" scale={1.6} speed={0.5} />
      <GlowOrb position={[0.5, 2.4, -4]} color="#8b5cf6" scale={1.1} speed={0.8} />
      <GlowOrb position={[-1.5, -2.2, -3]} color="#a78bfa" scale={0.9} speed={0.7} />
    </Canvas>
  )
}
