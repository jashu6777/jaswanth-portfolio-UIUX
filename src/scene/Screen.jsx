import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Generates a tasteful "UI mockup" texture on a canvas — header, content blocks, a metric pill.
// Per project palette, so each screen looks distinct.
function makeUITexture(project) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  const { bg, surface, accent, text } = project.palette;
  const isLight = project.palette.bg.startsWith('#f') || project.palette.bg.startsWith('#e');

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top status / window chrome
  ctx.fillStyle = surface;
  ctx.fillRect(0, 0, canvas.width, 60);
  // Window dots
  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(30 + i * 22, 30, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // App header
  ctx.fillStyle = text;
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText(project.company, 40, 110);
  ctx.font = '400 16px Inter, sans-serif';
  ctx.fillStyle = isLight ? '#6b6f7a' : 'rgba(255,255,255,0.5)';
  ctx.fillText(project.title, 40, 140);

  // Big metric pill
  ctx.fillStyle = accent;
  roundRect(ctx, 40, 180, 280, 80, 12);
  ctx.fillStyle = isLight ? '#fff' : '#0a0e1a';
  ctx.font = '700 32px Inter, sans-serif';
  ctx.fillText(project.metric, 60, 232);

  // Content blocks — table/list pattern
  ctx.fillStyle = surface;
  for (let i = 0; i < 5; i++) {
    roundRect(ctx, 40, 300 + i * 90, 688, 70, 10);
  }
  // Block contents (faux text + accent strip)
  for (let i = 0; i < 5; i++) {
    const y = 300 + i * 90;
    // accent strip
    ctx.fillStyle = accent;
    roundRect(ctx, 56, y + 16, 4, 38, 2);
    // faux title
    ctx.fillStyle = text;
    ctx.fillRect(76, y + 22, 220 + Math.random() * 120, 8);
    // faux subtitle
    ctx.fillStyle = isLight ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.25)';
    ctx.fillRect(76, y + 40, 360 + Math.random() * 200, 5);
    ctx.fillRect(76, y + 50, 180 + Math.random() * 80, 5);
  }

  // Bottom tab bar
  ctx.fillStyle = surface;
  ctx.fillRect(0, canvas.height - 80, canvas.width, 80);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i === 1 ? accent : (isLight ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.3)');
    ctx.beginPath();
    ctx.arc(120 + i * 175, canvas.height - 40, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}

export default function Screen({ project, position, rotation, index }) {
  const meshRef = useRef();
  const texture = useMemo(() => makeUITexture(project), [project]);

  // Gentle individual float — different phase per screen
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.elapsedTime;
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5 + index * 1.3) * 0.04;
  });

  // Aspect ratio: tablet-ish 3:4
  const W = 1.5;
  const H = 2.0;

  return (
    <group position={position} rotation={rotation}>
      {/* Soft shadow card behind */}
      <mesh position={[0.05, -0.05, -0.02]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial color="#000" opacity={0.08} transparent />
      </mesh>
      {/* Main card */}
      <mesh ref={meshRef}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* Subtle bezel */}
      <mesh position={[0, 0, -0.005]}>
        <planeGeometry args={[W + 0.04, H + 0.04]} />
        <meshBasicMaterial color={project.palette.surface} />
      </mesh>
    </group>
  );
}
