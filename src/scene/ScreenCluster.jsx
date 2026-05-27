import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import Screen from './Screen.jsx';

// Layout presets for each section. Each project gets a position+rotation per section.
// Positions are computed in section space; the camera moves around them.
function getLayouts(count) {
  const layouts = {
    hero: [],      // fan formation, center
    about: [],     // tight stack to the right
    work: [],      // grid gallery, lower
    skills: [],    // converged near origin (one in focus)
    contact: [],   // tight cluster at origin (small)
  };

  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);

    // HERO: fanned arc in front of camera
    const angle = (t - 0.5) * Math.PI * 0.55;
    layouts.hero.push({
      pos: [Math.sin(angle) * 4.5, Math.cos(t * Math.PI * 2) * 0.3, -Math.cos(angle) * 1.5],
      rot: [0, -angle * 0.6, (t - 0.5) * 0.08],
    });

    // ABOUT: vertical stack to the right
    layouts.about.push({
      pos: [3.2 + (i % 2) * 0.4, (count / 2 - i) * 0.8, -i * 0.15],
      rot: [0, -0.35, 0.04],
    });

    // WORK: 3x2-ish grid lower
    const col = i % 3;
    const row = Math.floor(i / 3);
    layouts.work.push({
      pos: [(col - 1) * 3.2, -3 - row * 2.8, -0.5],
      rot: [0.1, (col - 1) * 0.15, 0],
    });

    // SKILLS: one front-and-center, others recede
    layouts.skills.push({
      pos: [i === 0 ? 0 : (t - 0.5) * 12, i === 0 ? 0 : -1 - i * 0.3, i === 0 ? 0 : -3 - i * 1.5],
      rot: [0, i === 0 ? 0 : (t - 0.5) * 0.5, 0],
    });

    // CONTACT: converged stack, slightly fanned
    layouts.contact.push({
      pos: [(t - 0.5) * 1.2, Math.sin(t * Math.PI * 4) * 0.3, -i * 0.2],
      rot: [0, (t - 0.5) * 0.3, 0],
    });
  }

  return layouts;
}

// Map scroll progress to a section + local t value
function getSectionBlend(progress) {
  const sections = ['hero', 'about', 'work', 'skills', 'contact'];
  const stops = [0.0, 0.2, 0.45, 0.7, 1.0];

  for (let i = 0; i < stops.length - 1; i++) {
    if (progress >= stops[i] && progress <= stops[i + 1]) {
      const localT = (progress - stops[i]) / (stops[i + 1] - stops[i]);
      const smooth = localT * localT * (3 - 2 * localT);
      return { from: sections[i], to: sections[i + 1], t: smooth };
    }
  }
  return { from: 'contact', to: 'contact', t: 0 };
}

const lerp = (a, b, t) => a + (b - a) * t;

export default function ScreenCluster({ projects, scrollProgress }) {
  const layouts = useMemo(() => getLayouts(projects.length), [projects.length]);
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    // Subtle ambient drift — feels alive without being distracting
    groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.15) * 0.02;
  });

  const { from, to, t } = getSectionBlend(scrollProgress);

  return (
    <group ref={groupRef}>
      {projects.map((project, i) => {
        const a = layouts[from][i];
        const b = layouts[to][i];
        const pos = [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)];
        const rot = [lerp(a.rot[0], b.rot[0], t), lerp(a.rot[1], b.rot[1], t), lerp(a.rot[2], b.rot[2], t)];

        return (
          <Screen
            key={project.id}
            project={project}
            position={pos}
            rotation={rot}
            index={i}
          />
        );
      })}
    </group>
  );
}
