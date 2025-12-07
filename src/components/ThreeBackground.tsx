import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedStars() {
  const ref = useRef<THREE.Points>(null)
  const sphere = useMemo(() => {
    const positions = new Float32Array(10000 * 3)
    for (let i = 0; i < 10000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120
      positions[i * 3 + 1] = (Math.random() - 0.5) * 120
      positions[i * 3 + 2] = (Math.random() - 0.5) * 120
    }
    return positions
  }, [])

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20
      ref.current.rotation.y -= delta / 25
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.08}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

function FloatingShapes() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.3
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.6
      meshRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.5) * 0.4
    }
  })

  return (
    <mesh ref={meshRef} position={[3, 0, -6]}>
      <octahedronGeometry args={[1.2, 0]} />
      <meshStandardMaterial 
        color="#ffffff" 
        wireframe 
        opacity={0.15} 
        transparent
        emissive="#ffffff"
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}

function FloatingShapes2() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x -= delta * 0.15
      meshRef.current.rotation.z += delta * 0.25
      meshRef.current.position.y = Math.cos(state.clock.elapsedTime) * 0.6
      meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.4
    }
  })

  return (
    <mesh ref={meshRef} position={[-3, 0, -6]}>
      <tetrahedronGeometry args={[1.2, 0]} />
      <meshStandardMaterial 
        color="#ffffff" 
        wireframe 
        opacity={0.15} 
        transparent
        emissive="#ffffff"
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}

function FloatingShapes3() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y -= delta * 0.3
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.5
      meshRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.7) * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 2, -7]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial 
        color="#ffffff" 
        wireframe 
        opacity={0.15} 
        transparent
        emissive="#ffffff"
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 w-full h-full z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.4} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ffffff" />
        <AnimatedStars />
        <FloatingShapes />
        <FloatingShapes2 />
        <FloatingShapes3 />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  )
}

