'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function StarField() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 800
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.01
      ref.current.rotation.x += delta * 0.003
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#D4AF37"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  )
}

function FloatingRing({ radius = 2, color = '#D4AF37', speed = 0.2, axis = 'x' as 'x' | 'y' }) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) {
      if (axis === 'x') ref.current.rotation.x += delta * speed
      else ref.current.rotation.y += delta * speed
      ref.current.rotation.z += delta * speed * 0.3
    }
  })

  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <torusGeometry args={[radius, 0.008, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.08} />
    </mesh>
  )
}

export default function ThreeScene() {
  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <StarField />
        <FloatingRing radius={3} color="#D4AF37" speed={0.08} axis="x" />
        <FloatingRing radius={4.5} color="#004D98" speed={0.05} axis="y" />
        <FloatingRing radius={6} color="#74ACDF" speed={0.03} axis="x" />
      </Canvas>
    </div>
  )
}
