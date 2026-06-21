import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Drifting broken fragments forming a loose "404" feel — interactive: fragments react to pointer
function Fragment({ position, color, scale, geometry = 'box' }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.15
      ref.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.1}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry === 'box' && <boxGeometry args={[1, 1, 1]} />}
        {geometry === 'tetra' && <tetrahedronGeometry args={[0.8, 0]} />}
        {geometry === 'octa' && <octahedronGeometry args={[0.8, 0]} />}
        <MeshDistortMaterial color={color} distort={0.15} speed={1.4} roughness={0.2} metalness={0.75} wireframe={Math.random() > 0.6} />
      </mesh>
    </Float>
  )
}

function CursorLight() {
  const ref = useRef()
  const { viewport } = useThree()
  useFrame((state) => {
    if (ref.current) {
      const x = (state.mouse.x * viewport.width) / 2
      const y = (state.mouse.y * viewport.height) / 2
      ref.current.position.lerp(new THREE.Vector3(x, y, 1), 0.06)
    }
  })
  return <pointLight ref={ref} intensity={1.2} color="#818cf8" distance={6} />
}

function Particles() {
  const count = 120
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
    }
    return arr
  }, [])
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#a5b4fc" transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}

export default function NotFoundScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }} style={{ background: 'transparent' }} dpr={[1, 1.4]}>
      <ambientLight intensity={0.3} />
      <CursorLight />
      <pointLight position={[-3, 2, 1]} intensity={0.4} color="#8b5cf6" />

      <Particles />

      <Fragment position={[-2.6, 1.2, -2]} color="#6366f1" scale={0.6} geometry="box" />
      <Fragment position={[2.4, -0.8, -2.5]} color="#a78bfa" scale={0.5} geometry="tetra" />
      <Fragment position={[1.6, 1.6, -3]} color="#818cf8" scale={0.45} geometry="octa" />
      <Fragment position={[-1.4, -1.8, -2.8]} color="#4f46e5" scale={0.4} geometry="box" />
      <Fragment position={[0.2, 0, -3.5]} color="#8b5cf6" scale={0.35} geometry="tetra" />
    </Canvas>
  )
}
