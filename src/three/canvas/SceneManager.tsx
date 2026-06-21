import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScrollStore } from '../../app/store/useScrollStore';
import { useMouseStore } from '../../app/store/useMouseStore';
import { HeroCanvas } from '../../sections/01_Hero/HeroCanvas';
import { EngineeringCanvas } from '../../sections/03_EngineeringCore/EngineeringCanvas';
import { CaseStudyCanvas } from '../../sections/04_SmartCanteen/CaseStudyCanvas';
import { EnterpriseCanvas } from '../../sections/05_EmployeeReward/EnterpriseCanvas';
import { OriginCanvas } from '../../sections/06_EventManagement/OriginCanvas';
import { CommandCanvas } from '../../sections/08_CommandCenter/CommandCanvas';
import * as THREE from 'three';

// Map section IDs to their scene components and the sections they should be visible during
const SCENE_MAP: { id: string; sections: string[]; Component: React.FC }[] = [
  { id: 'hero', sections: ['hero'], Component: HeroCanvas },
  { id: 'engineering', sections: ['identity', 'engineering-core'], Component: EngineeringCanvas },
  { id: 'canteen', sections: ['smart-canteen'], Component: CaseStudyCanvas },
  { id: 'enterprise', sections: ['employee-reward'], Component: EnterpriseCanvas },
  { id: 'origin', sections: ['event-management'], Component: OriginCanvas },
  { id: 'command', sections: ['command-center', 'contact'], Component: CommandCanvas },
];

function SceneGroup({ isActive, Component }: { isActive: boolean; Component: React.FC }) {
  const groupRef = useRef<THREE.Group>(null);
  const opacityRef = useRef(isActive ? 1 : 0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    // Smooth opacity transition
    const target = isActive ? 1 : 0;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, target, delta * 3);

    // Hide completely when fully faded out (performance)
    groupRef.current.visible = opacityRef.current > 0.01;

    // Apply mouse parallax — subtle perspective shift
    const mouse = useMouseStore.getState().position;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.03,
      delta * 2
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouse.y * 0.02,
      delta * 2
    );
  });

  return (
    <group ref={groupRef} visible={isActive}>
      <Component />
    </group>
  );
}

export function SceneManager() {
  const activeSection = useScrollStore((s) => s.activeSection);

  return (
    <>
      {SCENE_MAP.map(({ id, sections, Component }) => (
        <SceneGroup
          key={id}
          isActive={sections.includes(activeSection)}
          Component={Component}
        />
      ))}
    </>
  );
}
