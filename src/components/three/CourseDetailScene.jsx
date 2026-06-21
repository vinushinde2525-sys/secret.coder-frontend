import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'

// Single focused glowing orb behind hero banner — calmer than Home, frames course imagery
function HeroOrb({ color }) {
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.06 })
  return (
    <Sphere ref={ref} args={[1.3, 80, 80]} position={[2.2, 0, -3]}>
      <MeshDistortMaterial color={color} emissive={color} emissiveIntensity={0.35} distort={0.22} speed={1} roughness={0.3} metalness={0.65} transparent opacity={0.55} />
    </Sphere>
  )
}

function FloatingShard({ position, color, scale }) {
  return (
    <Float speed={1} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh position={position} scale={scale}>
        <tetrahedronGeometry args={[0.5, 0]} />
        <MeshDistortMaterial color={color} distort={0.15} speed={1.4} roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  )
}

function Particles() {
  const count = 80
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
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.015 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#a5b4fc" transparent opacity={0.45} sizeAttenuation />
    </points>
  )
}

export default function CourseDetailScene({ accentColor = '#6366f1' }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.3} />
      <pointLight position={[2.2, 0, 0]} intensity={1.3} color={accentColor} distance={9} />
      <pointLight position={[-3, 2, 1]} intensity={0.4} color="#8b5cf6" />

      <Particles />
      <HeroOrb color={accentColor} />
      <FloatingShard position={[-2.8, 1.4, -2.5]} color="#818cf8" scale={0.7} />
      <FloatingShard position={[-1.6, -1.8, -3]} color="#a78bfa" scale={0.5} />
    </Canvas>
  )
}
