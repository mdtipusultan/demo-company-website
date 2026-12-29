"use client";

import React, { useState, useRef } from "react";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export default function TiltCard3D({
  children,
  className = "",
  intensity = 10,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1,1,1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * intensity * 2;
    const rotateX = (0.5 - py) * intensity * 2;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(16px) scale3d(1.02,1.02,1.02)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 0.24 });
    setHovered(true);
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1,1,1)");
    setGlare((g) => ({ ...g, opacity: 0 }));
    setHovered(false);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transition: hovered
          ? "transform 110ms ease-out, box-shadow 220ms ease"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms ease",
        transformStyle: "preserve-3d",
        boxShadow: hovered
          ? "0 28px 55px -18px rgba(5, 35, 25, 0.42), 0 0 0 1px rgba(226, 200, 144, 0.55)"
          : "0 10px 26px -14px rgba(5, 35, 25, 0.14)",
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(246,220,158,0.9), transparent 58%)`,
        }}
      />
    </div>
  );
}
