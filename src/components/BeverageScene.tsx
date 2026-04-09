import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

function Cylinder({ color, position, scale = 1 }: { color: string; position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 32]} />
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1.5}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff3535" />
      <Cylinder color="#00ff00" position={[-2.5, 0, 0]} scale={1.2} />
      <Cylinder color="#ff6600" position={[0, 0.5, 0]} scale={1} />
      <Cylinder color="#0088ff" position={[2.5, -0.2, 0]} scale={1.1} />
      <Environment preset="city" />
    </>
  );
}

const BeverageScene = () => {
  return (
    <div className="w-full h-[400px] lg:h-[500px]">
      <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-muted-foreground">Loading 3D...</div>}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default BeverageScene;
