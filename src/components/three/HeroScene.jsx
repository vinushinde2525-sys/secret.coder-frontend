import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Ring, Stars, Trail } from '@react-three/drei'
import * as THREE from 'three'

// Central glowing "planet" — core visual anchor, matches orbital reference mood
function CorePlanet() {
  const mesh = useRef()
  const glow = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (mesh.current) mesh.current.rotation.y = t * 0.08
    if (glow.current) glow.current.rotation.y = -t * 0.05
  })
  return (
    <group position={[1.6, -0.3, -2]}>
      {/* outer glow halo */}
      <mesh ref={glow} scale={1.35}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.08} />
      </mesh>
      <Sphere ref={mesh} args={[1.4, 96, 96]}>
        <MeshDistortMaterial
          color="#4338ca"
          emissive="#312e81"
          emissiveIntensity={0.4}
          distort={0.25}
          speed={1.2}
          roughness={0.25}
          metalness={0.7}
        />
      </Sphere>
    </group>
  )
}

// Orbital rings around the core planet
function OrbitRing({ radius, tilt, color, speed = 1, opacity = 0.25 }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * speed * 0.06
  })
  return (
    <group position={[1.6, -0.3, -2]} rotation={[tilt, 0, 0]}>
      <mesh ref={ref}>
        <ringGeometry args={[radius, radius + 0.012, 128]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

// Small satellites traveling the orbit lines
function OrbitSatellite({ radius, tilt, speed, color, size = 0.05 }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed
    if (ref.current) {
      ref.current.position.set(
        1.6 + Math.cos(t) * radius,
        -0.3 + Math.sin(t) * radius * Math.sin(tilt),
        -2 + Math.sin(t) * radius * Math.cos(tilt),
      )
    }
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
    </mesh>
  )
}

// Small floating distant spheres for depth
function FloatingSphere({ position, color, scale = 1, distort = 0.3, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={0.25} floatIntensity={0.7}>
      <Sphere args={[scale, 48, 48]} position={position}>
        <MeshDistortMaterial color={color} distort={distort} speed={1.5} roughness={0.2} metalness={0.6} transparent opacity={0.65} />
      </Sphere>
    </Float>
  )
}

// Starfield particles
function Particles() {
  const count = 200
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 16
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2
    }
    return arr
  }, [])
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.015 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#a5b4fc" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 55 }} style={{ background: 'transparent' }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} color="#a5b4fc" />
      <pointLight position={[1.6, -0.3, 0]} intensity={1.4} color="#818cf8" distance={8} />
      <pointLight position={[-3, 2, 1]} intensity={0.4} color="#8b5cf6" />

      <Stars radius={50} depth={30} count={1200} factor={2} saturation={0} fade speed={0.4} />
      <Particles />

      {/* Core orbital system — matches reference planet/orbit aesthetic */}
      <CorePlanet />
      <OrbitRing radius={2.1} tilt={1.45} color="#818cf8" speed={1} opacity={0.3} />
      <OrbitRing radius={2.7} tilt={1.3}  color="#a78bfa" speed={0.7} opacity={0.18} />
      <OrbitSatellite radius={2.1} tilt={1.45} speed={0.35} color="#c4b5fd" size={0.045} />
      <OrbitSatellite radius={2.7} tilt={1.3}  speed={0.22} color="#fbbf24" size={0.06} />

      {/* Distant depth spheres */}
      <FloatingSphere position={[-2.8, 1.4, -3]} color="#6366f1" scale={0.55} speed={0.7} />
      <FloatingSphere position={[-2.2, -1.6, -4]} color="#4f46e5" scale={0.35} speed={1.1} distort={0.4} />
    </Canvas>
  )
}
