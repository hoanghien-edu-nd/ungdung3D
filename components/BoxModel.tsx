import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { Dimensions, ViewOptions, FACE_CONFIGS } from '../types';
import { BoxFace } from './BoxFace';

interface BoxModelProps {
  dimensions: Dimensions;
  unfoldProgress: number; // 0 to 1
  viewOptions: ViewOptions;
}

export const BoxModel: React.FC<BoxModelProps> = ({
  dimensions,
  unfoldProgress,
  viewOptions,
}) => {
  const { length, width, height } = dimensions;

  // Refs for pivot groups to animate rotation
  const frontPivotRef = useRef<Group>(null);
  const backPivotRef = useRef<Group>(null);
  const leftPivotRef = useRef<Group>(null);
  const rightPivotRef = useRef<Group>(null);
  const topPivotRef = useRef<Group>(null);

  // Animation logic
  useFrame(() => {
    // Max rotation angle (90 degrees in radians)
    const maxRotation = Math.PI / 2;
    const progress = unfoldProgress;

    // Standard faces unfold 90 degrees outward
    if (frontPivotRef.current) frontPivotRef.current.rotation.x = maxRotation * progress;
    if (backPivotRef.current) backPivotRef.current.rotation.x = -maxRotation * progress;
    if (leftPivotRef.current) leftPivotRef.current.rotation.z = maxRotation * progress;
    if (rightPivotRef.current) rightPivotRef.current.rotation.z = -maxRotation * progress;
    
    // Top Face Logic (Attached to Back Face)
    // Closed (progress=0): Top Face is a "Lid", rotated 90 deg relative to Back Face to cover the box.
    // Open (progress=1): Top Face is flat extension of Back Face (0 deg relative to Back).
    if (topPivotRef.current) {
        // Linearly interpolate from 90 deg (PI/2) to 0 deg
        topPivotRef.current.rotation.x = (Math.PI / 2) * (1 - progress);
    }
  });

  // Dimensions mapping:
  // Length (d) -> X axis
  // Width (r) -> Z axis (Depth)
  // Height (c) -> Y axis

  // Place the bottom face at y = 0 so it sits on the grid "ground"
  const bottomY = 0;

  return (
    <group>
      {/* BOTTOM FACE (Anchor at y=0) */}
      {/* Rotated flat on XZ plane */}
      <BoxFace
        width={length}
        height={width}
        color={FACE_CONFIGS.bottom.color}
        label={FACE_CONFIGS.bottom.label}
        viewOptions={viewOptions}
        position={[0, bottomY, 0]}
        rotation={[-Math.PI / 2, 0, 0]} 
      />

      {/* FRONT FACE Pivot Group */}
      {/* Pivot at: y = bottomY, z = +width/2 (Front Edge) */}
      <group position={[0, bottomY, width / 2]} ref={frontPivotRef}>
        <BoxFace
          width={length}
          height={height}
          color={FACE_CONFIGS.front.color}
          label={FACE_CONFIGS.front.label}
          viewOptions={viewOptions}
          // Extends UP from pivot (along +Y)
          position={[0, height / 2, 0]} 
          rotation={[0, 0, 0]}
        />
      </group>

      {/* BACK FACE Pivot Group */}
      {/* Pivot at: y = bottomY, z = -width/2 (Back Edge) */}
      <group position={[0, bottomY, -width / 2]} ref={backPivotRef}>
        <BoxFace
          width={length}
          height={height}
          color={FACE_CONFIGS.back.color}
          label={FACE_CONFIGS.back.label}
          viewOptions={viewOptions}
          // Extends UP from pivot
          position={[0, height / 2, 0]}
          rotation={[0, Math.PI, 0]} // Face outward (Text correction)
        />

        {/* TOP FACE Pivot Group (Attached to Top Edge of Back Face) */}
        {/* Pivot at: y = height (relative to Back Pivot) */}
        <group position={[0, height, 0]} ref={topPivotRef}>
           <BoxFace
            width={length}
            height={width} // The top face dimension extending from back is the box width (depth)
            color={FACE_CONFIGS.top.color}
            label={FACE_CONFIGS.top.label}
            viewOptions={viewOptions}
            // Extends from pivot. 
            // In local frame (rotated 90deg X when closed), it extends along local +Y which maps to World +Z (Forward)
            position={[0, width / 2, 0]}
            rotation={[0, 0, 0]} 
          />
        </group>
      </group>

      {/* LEFT FACE Pivot Group */}
      {/* Pivot at: x = -length/2 (Left Edge) */}
      <group position={[-length / 2, bottomY, 0]} ref={leftPivotRef}>
        <BoxFace
          width={width} // Side width
          height={height}
          color={FACE_CONFIGS.left.color}
          label={FACE_CONFIGS.left.label}
          viewOptions={viewOptions}
          // Extends UP from pivot
          position={[0, height / 2, 0]}
          rotation={[0, -Math.PI / 2, 0]} // Face Left
        />
      </group>

      {/* RIGHT FACE Pivot Group */}
      {/* Pivot at: x = +length/2 (Right Edge) */}
      <group position={[length / 2, bottomY, 0]} ref={rightPivotRef}>
        <BoxFace
          width={width}
          height={height}
          color={FACE_CONFIGS.right.color}
          label={FACE_CONFIGS.right.label}
          viewOptions={viewOptions}
          // Extends UP from pivot
          position={[0, height / 2, 0]}
          rotation={[0, Math.PI / 2, 0]} // Face Right
        />
      </group>
    </group>
  );
};