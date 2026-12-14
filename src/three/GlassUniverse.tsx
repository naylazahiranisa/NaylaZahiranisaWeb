import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  Sparkles,
} from '@react-three/drei'
import { useCallback, useMemo, useRef, type ReactNode } from 'react'
import * as THREE from 'three'

type Variant = 'hero' | 'contact'

type SceneProps = {
  active: boolean
  reduced: boolean
  variant: Variant
}

function LiquidCore({ motion }: { motion: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  const configure = useCallback(
    (material: THREE.MeshPhysicalMaterial | null) => {
      if (!material) return
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = uniforms.uTime
        shader.vertexShader = `uniform float uTime;\n${shader.vertexShader}`
        shader.vertexShader = shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float organic = sin(position.y * 4.1 + uTime * 0.9) * 0.055
            + sin(position.x * 3.3 + uTime * 0.65) * 0.045
            + sin(position.z * 3.8 + uTime * 0.8) * 0.045;
          transformed += normal * organic;`,
        )
      }
      material.customProgramCacheKey = () => 'soft-lavender-liquid-core'
      material.needsUpdate = true
    },
    [uniforms],
  )

  useFrame((state, delta) => {
    if (!motion) return
    uniforms.uTime.value += Math.min(delta, 0.05)
    if (mesh.current) {
      mesh.current.rotation.y += Math.min(delta, 0.05) * 0.16
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.25) * 0.12
    }
  })

  return (
    <mesh ref={mesh} scale={[0.94, 0.82, 0.94]} position={[0, 0.02, 0]}>
      <icosahedronGeometry args={[0.76, 24]} />
      <meshPhysicalMaterial
        ref={configure}
        color="#c9aee9"
        metalness={0.92}
        roughness={0.14}
        clearcoat={1}
        clearcoatRoughness={0.12}
        iridescence={0.6}
        iridescenceIOR={1.35}
        iridescenceThicknessMinimum={120}
        iridescenceThicknessMaximum={520}
        envMapIntensity={1.9}
      />
    </mesh>
  )
}

function GlassSphere() {
  return (
    <mesh>
      <sphereGeometry args={[1.42, 96, 96]} />
      <meshPhysicalMaterial
        color="#f6efff"
        transmission={1}
        thickness={1.5}
        roughness={0.055}
        ior={1.42}
        clearcoat={1}
        clearcoatRoughness={0.08}
        metalness={0}
        dispersion={0.28}
        attenuationColor="#c8aee6"
        attenuationDistance={2.6}
        specularIntensity={1}
        envMapIntensity={1.35}
      />
    </mesh>
  )
}

function ChromeRing({
  radius,
  tube,
  rotation,
  arc = Math.PI * 2,
  color = '#c4a9e2',
  opacity = 1,
}: {
  radius: number
  tube: number
  rotation: [number, number, number]
  arc?: number
  color?: string
  opacity?: number
}) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, tube, 24, 220, arc]} />
      <meshPhysicalMaterial
        color={color}
        metalness={1}
        roughness={0.16}
        clearcoat={1}
        clearcoatRoughness={0.08}
        iridescence={0.45}
        iridescenceIOR={1.3}
        envMapIntensity={2.4}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  )
}

const orbiters = [
  { radius: 2.08, y: 0.32, phase: 0.4, size: 0.085, glass: true },
  { radius: 2.42, y: -0.26, phase: 2.3, size: 0.062, glass: true },
  { radius: 1.92, y: 0.78, phase: 4.1, size: 0.05, glass: false },
  { radius: 2.62, y: 0.62, phase: 5.4, size: 0.04, glass: false },
  { radius: 2.25, y: -0.72, phase: 3.2, size: 0.055, glass: true },
  { radius: 2.75, y: -0.05, phase: 1.2, size: 0.03, glass: false },
]

function OrbitingParticles({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!motion || !group.current) return
    group.current.rotation.y += Math.min(delta, 0.05) * 0.075
  })

  return (
    <group ref={group}>
      {orbiters.map((orbiter, index) => {
        const x = Math.cos(orbiter.phase) * orbiter.radius
        const z = Math.sin(orbiter.phase) * orbiter.radius
        return (
          <mesh key={index} position={[x, orbiter.y, z]}>
            <sphereGeometry args={[orbiter.size, 24, 24]} />
            {orbiter.glass ? (
              <meshPhysicalMaterial
                color="#fbf6ff"
                transmission={0.92}
                thickness={0.45}
                roughness={0.04}
                ior={1.4}
                clearcoat={1}
                envMapIntensity={1.6}
              />
            ) : (
              <meshPhysicalMaterial
                color="#a98acd"
                metalness={1}
                roughness={0.2}
                envMapIntensity={1.8}
              />
            )}
          </mesh>
        )
      })}

      {[2.08, 2.42, 2.75].map((radius, index) => (
        <mesh
          key={`path-${radius}`}
          rotation={[Math.PI / 2 + index * 0.06, index * 0.18, index * 0.07]}
        >
          <torusGeometry args={[radius, 0.0035, 6, 180]} />
          <meshBasicMaterial
            color="#a98acd"
            transparent
            opacity={0.22 - index * 0.04}
          />
        </mesh>
      ))}
    </group>
  )
}

function Sculpture({ motion }: { motion: boolean }) {
  return (
    <Float
      speed={motion ? 1.1 : 0}
      rotationIntensity={motion ? 0.18 : 0}
      floatIntensity={motion ? 0.55 : 0}
      floatingRange={[-0.06, 0.08]}
    >
      <group position={[0, 0.06, 0]}>
        <GlassSphere />
        <LiquidCore motion={motion} />

        <ChromeRing radius={2.06} tube={0.042} rotation={[1.18, 0.28, 0.15]} />
        <ChromeRing
          radius={2.46}
          tube={0.018}
          rotation={[1.52, -0.42, 0.55]}
          color="#e3d5f5"
          opacity={0.85}
        />
        <ChromeRing
          radius={1.74}
          tube={0.026}
          rotation={[1.34, 1.1, -0.35]}
          arc={Math.PI * 1.52}
          color="#bda0dd"
          opacity={0.9}
        />

        <OrbitingParticles motion={motion} />
      </group>
    </Float>
  )
}

function Rig({
  children,
  motion,
  variant,
}: {
  children: ReactNode
  motion: boolean
  variant: Variant
}) {
  const group = useRef<THREE.Group>(null)
  const { camera, pointer, size } = useThree()
  const baseZ = variant === 'contact' ? 5.5 : 6.7

  useFrame((state, delta) => {
    const clampDelta = Math.min(delta, 0.05)
    const node = group.current

    if (node) {
      const scale = size.width < 560 ? 0.8 : size.width < 900 ? 0.92 : 1
      node.scale.setScalar(scale)

      if (motion) {
        node.rotation.y = THREE.MathUtils.damp(
          node.rotation.y,
          pointer.x * 0.28,
          2.4,
          clampDelta,
        )
        node.rotation.x = THREE.MathUtils.damp(
          node.rotation.x,
          -pointer.y * 0.16,
          2.4,
          clampDelta,
        )
        node.position.x = THREE.MathUtils.damp(
          node.position.x,
          pointer.x * 0.1,
          2,
          clampDelta,
        )
        node.position.y =
          0.06 + Math.sin(state.clock.elapsedTime * 0.42) * 0.055
      }
    }

    const scrollProgress =
      typeof window === 'undefined'
        ? 0
        : Math.min(
            window.scrollY / Math.max(window.innerHeight, 1),
            variant === 'hero' ? 1.2 : 0.35,
          )

    const targetZ = baseZ + scrollProgress * (variant === 'hero' ? 1.5 : 0.2)
    const targetY = variant === 'hero' ? scrollProgress * 0.45 : 0

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetZ,
      motion ? 2 : 12,
      clampDelta,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY,
      motion ? 2 : 12,
      clampDelta,
    )
    camera.lookAt(0, 0, 0)
  })

  return <group ref={group}>{children}</group>
}

function Scene({ motion, variant }: { motion: boolean; variant: Variant }) {
  return (
    <>
      <ambientLight intensity={0.9} color="#ffffff" />
      <directionalLight position={[4.5, 6, 7]} intensity={2.4} color="#fff7ff" />
      <pointLight
        position={[-5, -2, 4]}
        intensity={22}
        distance={14}
        decay={2}
        color="#c9b0ea"
      />
      <pointLight
        position={[4, 2, -4]}
        intensity={16}
        distance={12}
        decay={2}
        color="#e5d7f8"
      />

      <Rig motion={motion} variant={variant}>
        <Sculpture motion={motion} />
      </Rig>

      {motion ? (
        <Sparkles
          count={44}
          scale={[8, 7, 6]}
          size={2.4}
          speed={0.22}
          opacity={0.4}
          color="#b498d9"
          noise={0.7}
        />
      ) : null}

      <ContactShadows
        position={[0, -2.15, 0]}
        opacity={0.2}
        scale={9}
        blur={2.6}
        far={3.6}
        resolution={256}
        frames={1}
        color="#765b99"
      />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 0, -10]}
          scale={[22, 22, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          rotation-y={Math.PI / 2}
          position={[-6, 1, 0]}
          scale={[12, 12, 1]}
          color="#e9dcff"
        />
        <Lightformer
          form="circle"
          intensity={3.2}
          position={[4.5, 4.5, 4]}
          scale={4.5}
          color="#ffffff"
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          position={[-4, 3, 4]}
          scale={4}
          color="#d8c7f0"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          rotation-x={Math.PI / 2}
          position={[0, -6, 1]}
          scale={[10, 10, 1]}
          color="#f4edff"
        />
      </Environment>
    </>
  )
}

export default function GlassUniverse({ active, reduced, variant }: SceneProps) {
  const motion = !reduced
  const dpr: [number, number] = [1, Math.min(window.devicePixelRatio || 1, 1.8)]

  return (
    <div className="scene-fade absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{
          position: [0, 0, variant === 'contact' ? 5.5 : 6.7],
          fov: variant === 'contact' ? 38 : 34,
          near: 0.1,
          far: 40,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        frameloop={active && motion ? 'always' : 'demand'}
        style={{ background: 'transparent' }}
      >
        <Scene motion={motion} variant={variant} />
      </Canvas>
    </div>
  )
}
