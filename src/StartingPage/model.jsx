import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

function Model({ mouse }) {
  const { scene } = useGLTF("/assets/rabbit.glb");
  const modelRef = useRef();

  useFrame(() => {
    if (modelRef.current) {
      const x = (mouse.current.x / window.innerWidth - 0.5) * 0.5;
      const y = (mouse.current.y / window.innerHeight - 0.5) * 0.5;
      modelRef.current.rotation.y = x;
      modelRef.current.rotation.x = y;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={1.3} position={[0, -1, 0]} />;
}

export default function Hero3D() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  return (
    <section style={{ height: "100vh", width: "100%", position: "relative" }}>
      <Canvas
        camera={{ position: [0, 0, 5] }}
        style={{ background: "transparent" }}
        gl={{ alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <pointLight position={[-5, 5, 5]} intensity={0.5} />
        <pointLight position={[0, -5, 5]} intensity={0.3} />
        <Model mouse={mouse} />
        <OrbitControls enableRotate={false} enableZoom={false} enablePan={false} />
      </Canvas>
    </section>
  );
}
