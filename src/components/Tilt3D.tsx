import { useState, useRef, MouseEvent, ReactNode } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxRotation?: number; // default: 12
  scale?: number; // default: 1.04
  perspective?: number; // default: 1000
  style?: any;
  key?: string | number;
  [propName: string]: any;
}

export default function Tilt3D({ 
  children, 
  className = '', 
  maxRotation = 12, 
  scale = 1.04, 
  perspective = 1000,
  style,
  ...props
}: Tilt3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate normalized mouse positions (-0.5 to 0.5)
    const normalizedX = (e.clientX - rect.left) / width - 0.5;
    const normalizedY = (e.clientY - rect.top) / height - 0.5;

    // Calculate coordinate-based rotation angles
    // Moving mouse to the right rotates around Y-axis positively, moving up rotates around X-axis positively
    const rotX = -normalizedY * maxRotation;
    const rotY = normalizedX * maxRotation;

    setRotateX(rotX);
    setRotateY(rotY);

    // Calculate modern reflection spotlight coordinates (0% to 100%)
    const glareX = ((e.clientX - rect.left) / width) * 100;
    const glareY = ((e.clientY - rect.top) / height) * 100;
    setGlare({ x: glareX, y: glareY, opacity: 0.45 });
  };

  const handleMouseLeave = () => {
    // Smooth reset to neutral center with spring transition feel
    setRotateX(0);
    setRotateY(0);
    setGlare(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out select-none ${className}`}
      style={{
        perspective: `${perspective}px`,
        transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transformStyle: 'preserve-3d',
        ...style
      }}
      {...props}
    >
      {/* Cinematic Spotlight Glare Overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[inherit] z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(212, 175, 55, 0.18) 0%, transparent 65%)`,
          opacity: glare.opacity,
          mixBlendMode: 'screen',
        }}
      />
      
      {/* 3D Depth Inner Wrapper */}
      <div 
        style={{ 
          transform: 'translateZ(24px)', 
          transformStyle: 'preserve-3d',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {children}
      </div>
    </div>
  );
}
