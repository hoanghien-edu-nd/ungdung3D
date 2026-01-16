import React from 'react';
import { DoubleSide } from 'three';
import { Text, Line } from '@react-three/drei';
import { ViewOptions } from '../types';

interface BoxFaceProps {
  width: number;
  height: number;
  color: string;
  label: string;
  viewOptions: ViewOptions;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export const BoxFace: React.FC<BoxFaceProps> = ({
  width,
  height,
  color,
  label,
  viewOptions,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) => {
  const { showFaces, showEdges, showVertices } = viewOptions;

  // Dimensions for calculations
  const halfW = width / 2;
  const halfH = height / 2;

  // Vertex markers (circles at corners)
  const renderVertices = () => {
    if (!showVertices) return null;
    const corners = [
      [-halfW, halfH, 0],
      [halfW, halfH, 0],
      [-halfW, -halfH, 0],
      [halfW, -halfH, 0],
    ];

    return corners.map((pos, idx) => (
      <mesh key={idx} position={[pos[0], pos[1], 0.2]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshBasicMaterial color="#FF0000" /> {/* Bright Red */}
      </mesh>
    ));
  };

  // Edge Points for the Line component (Rectangle loop)
  const edgePoints: [number, number, number][] = [
    [-halfW, halfH, 0],
    [halfW, halfH, 0],
    [halfW, -halfH, 0],
    [-halfW, -halfH, 0],
    [-halfW, halfH, 0], // Close the loop
  ];

  return (
    <group position={position} rotation={rotation}>
      {/* The Face Mesh */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={color}
          side={DoubleSide}
          transparent={true}
          // Opacity 0.95 (5% transparency) for bolder faces
          opacity={showFaces ? 0.95 : 0.15} 
          metalness={0.1}
          roughness={0.8}
        />
      </mesh>

      {/* Edges - Rendered as a separate Line loop slightly above the face to prevent flickering */}
      {showEdges && (
        <Line
          points={edgePoints}
          color="#EAB308" // Dark Yellow (Yellow-500)
          lineWidth={3}
          position={[0, 0, 0.05]} // Lift z slightly to avoid z-fighting
        />
      )}

      {/* Label - Front Side */}
      <Text
        position={[0, 0, 0.2]}
        fontSize={Math.min(width, height) * 0.25}
        color="white"
        outlineColor="#713F12" // Darker outline for contrast
        outlineWidth={Math.min(width, height) * 0.02}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

      {/* Label - Back Side (Visible when unfolded/rotated) */}
      <Text
        position={[0, 0, -0.2]}
        rotation={[0, Math.PI, 0]}
        fontSize={Math.min(width, height) * 0.25}
        color="white"
        outlineColor="#713F12"
        outlineWidth={Math.min(width, height) * 0.02}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

      {renderVertices()}
    </group>
  );
};