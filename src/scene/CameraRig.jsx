import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

// Camera waypoints keyed to scroll progress (0..1 across 5 sections)
// Each section gets 0.2 of the scroll range.
const WAYPOINTS = [
  { p: 0.00, pos: [0,  0.0, 8.0], look: [0, 0, 0] },    // Hero — face the fan
  { p: 0.20, pos: [3,  0.5, 6.0], look: [1, 0, 0] },    // About — drift right, look at stack
  { p: 0.45, pos: [0, -1.0, 9.5], look: [0, -1, 0] },   // Work — pull back, look down at gallery
  { p: 0.70, pos: [0,  0.0, 3.5], look: [0, 0, 0] },    // Skills — zoom into one screen
  { p: 1.00, pos: [0,  0.0, 12.0], look: [0, 0, 0] },   // Contact — pull all the way back
];

const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (t) => t * t * (3 - 2 * t);

function sampleWaypoints(progress) {
  // Find the two waypoints we're between
  for (let i = 0; i < WAYPOINTS.length - 1; i++) {
    const a = WAYPOINTS[i];
    const b = WAYPOINTS[i + 1];
    if (progress >= a.p && progress <= b.p) {
      const localT = (progress - a.p) / (b.p - a.p);
      const t = smoothstep(localT);
      return {
        pos: [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)],
        look: [lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t)],
      };
    }
  }
  const last = WAYPOINTS[WAYPOINTS.length - 1];
  return { pos: last.pos, look: last.look };
}

export default function CameraRig({ scrollProgress }) {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const { pos, look } = sampleWaypoints(scrollProgress);

    // Smoothly interpolate position (LERP per-frame for buttery motion)
    const lerpAmount = 1 - Math.pow(0.001, delta);
    camera.position.x += (pos[0] - camera.position.x) * lerpAmount;
    camera.position.y += (pos[1] - camera.position.y) * lerpAmount;
    camera.position.z += (pos[2] - camera.position.z) * lerpAmount;

    targetLook.current.set(look[0], look[1], look[2]);
    currentLook.current.lerp(targetLook.current, lerpAmount);
    camera.lookAt(currentLook.current);
  });

  return null;
}
