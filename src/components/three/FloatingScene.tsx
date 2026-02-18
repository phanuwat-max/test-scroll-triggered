"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ===========================
   Individual Floating Shape
   =========================== */
function FloatingShape({
    position,
    color,
    geometry,
    speed = 0.3,
    distort = 0.2,
}: {
    position: [number, number, number];
    color: string;
    geometry: "torus" | "icosahedron" | "octahedron";
    speed?: number;
    distort?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
        meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
    });

    const geometryNode = useMemo(() => {
        switch (geometry) {
            case "torus":
                return <torusGeometry args={[1, 0.4, 16, 32]} />;
            case "icosahedron":
                return <icosahedronGeometry args={[1, 1]} />;
            case "octahedron":
                return <octahedronGeometry args={[1, 0]} />;
        }
    }, [geometry]);

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
            <mesh ref={meshRef} position={position} scale={0.8}>
                {geometryNode}
                <MeshDistortMaterial
                    color={color}
                    wireframe
                    transparent
                    opacity={0.3}
                    distort={distort}
                    speed={2}
                />
            </mesh>
        </Float>
    );
}

/* ===========================
   Particle Field
   =========================== */
function ParticleField() {
    const count = 120;
    const pointsRef = useRef<THREE.Points>(null);

    const positions = useMemo(() => {
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            arr[i * 3] = (Math.random() - 0.5) * 20;
            arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return arr;
    }, []);

    const colors = useMemo(() => {
        const arr = new Float32Array(count * 3);
        const palette = [
            new THREE.Color("#7C3AED"),
            new THREE.Color("#3B82F6"),
            new THREE.Color("#06B6D4"),
        ];
        for (let i = 0; i < count; i++) {
            const c = palette[Math.floor(Math.random() * palette.length)];
            arr[i * 3] = c.r;
            arr[i * 3 + 1] = c.g;
            arr[i * 3 + 2] = c.b;
        }
        return arr;
    }, []);

    useFrame((state) => {
        if (!pointsRef.current) return;
        pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
        pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                vertexColors
                transparent
                opacity={0.6}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    );
}

/* ===========================
   Main 3D Scene
   =========================== */
export default function FloatingScene() {
    return (
        <div className="pointer-events-none absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 6], fov: 60 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={0.3} />

                {/* Floating shapes */}
                <FloatingShape
                    position={[-3, 1.5, -2]}
                    color="#7C3AED"
                    geometry="torus"
                    speed={0.2}
                    distort={0.15}
                />
                <FloatingShape
                    position={[3, -1, -1]}
                    color="#3B82F6"
                    geometry="icosahedron"
                    speed={0.3}
                    distort={0.2}
                />
                <FloatingShape
                    position={[0, 2.5, -3]}
                    color="#06B6D4"
                    geometry="octahedron"
                    speed={0.25}
                    distort={0.1}
                />

                {/* Particles */}
                <ParticleField />
            </Canvas>
        </div>
    );
}
