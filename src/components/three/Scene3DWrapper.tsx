"use client";

import dynamic from "next/dynamic";

/* ===========================
   Scene3DWrapper
   ===========================
   Client-side wrapper for the Three.js scene.
   Uses dynamic import with ssr:false because
   Three.js requires WebGL (browser only).
   =========================== */
const FloatingScene = dynamic(
    () => import("@/components/three/FloatingScene"),
    { ssr: false }
);

export default function Scene3DWrapper() {
    return <FloatingScene />;
}
