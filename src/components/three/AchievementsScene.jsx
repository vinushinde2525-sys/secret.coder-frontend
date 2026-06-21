import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'

// Floating badge-like geometric icons drifting along an implied timeline path
function FloatingBadge({ position, color, shape = 'icosahedron', scale = 0.3 }) {
  const Geo = shape === 'icosahedron' ? 'icosahedronGeometry' : shape === 'octahedron' ? 'octahedronGeometry' : 'dodecahedronGeometry'
  return (
    <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.9}>
      <mesh position={position}>
        {shape === 'icosahedron' && <icosahedronGeometry args={[scale, 0]} />}
        {shape === 'octahedron' && <octahedronGeometry args={[scale, 0]} />}
        {shape === 'dodecahedron' && <dodecahedronGeometry args={[scale, 0]} />}
        <MeshDistortMaterial color={color} distort={0.2} speed={1.6} roughness={0.15} metalness={0.8} emissive={color} emissiveIntensity={0.3} />
      </mesh>
    </Float>
  )
}

function Sparkles() {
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
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#fbcfe8" transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}

export default function AchievementsScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.35} />
      <pointLight position={[-2, 1, 2]} intensity={1} color="#ec4899" distance={9} />
      <pointLight position={[2, -1, 1]} intensity={0.9} color="#8b5cf6" distance={9} />
      <pointLight position={[0, 2, -2]} intensity={0.5} color="#6366f1" />

      <Sparkles />

      <FloatingBadge position={[-3.2, 1.2, -3]} color="#fbbf24" shape="icosahedron" scale={0.32} />
      <FloatingBadge position={[-1.2, -1.5, -3.5]} color="#ec4899" shape="octahedron" scale={0.26} />
      <FloatingBadge position={[1.4, 1.6, -3]} color="#8b5cf6" shape="dodecahedron" scale={0.28} />
      <FloatingBadge position={[3.2, -1, -4]} color="#6366f1" shape="icosahedron" scale={0.24} />
      <FloatingBadge position={[0.2, -2.4, -3]} color="#a78bfa" shape="octahedron" scale={0.2} />
    </Canvas>
  )
}
