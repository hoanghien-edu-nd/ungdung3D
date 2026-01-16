import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import { Dimensions, ViewOptions } from '../types';
import { BoxModel } from './BoxModel';

interface SceneProps {
  dimensions: Dimensions;
  unfoldProgress: number;
  viewOptions: ViewOptions;
}

export const Scene: React.FC<SceneProps> = ({
  dimensions,
  unfoldProgress,
  viewOptions,
}) => {
  return (
    <div className="w-full h-full bg-gray-950">
      <Canvas shadows camera={{ position: [60, 60, 60], fov: 45 }}>
        <fog attach="fog" args={['#030712', 50, 200]} />
        
        {/* Lights */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 20, 10]} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} />

        {/* Controls */}
        <OrbitControls 
          makeDefault 
          minPolarAngle={0} 
          maxPolarAngle={Math.PI / 1.9} // Limit slightly below ground to prevent looking from underneath too much
          enableDamping={true}
          target={[0, dimensions.height / 3, 0]} // Look somewhat at the box center
        />

        {/* Content */}
        <group>
             <BoxModel 
                dimensions={dimensions} 
                unfoldProgress={unfoldProgress} 
                viewOptions={viewOptions}
             />
             
             {/* Grid Helper - Positioned at y=0 (Ground) */}
             {viewOptions.showGrid && (
                <Grid
                  position={[0, -0.05, 0]} // Slightly below 0 to avoid z-fighting with bottom face
                  args={[300, 300]}
                  cellSize={4}
                  sectionSize={20}
                  cellThickness={0.5}
                  sectionThickness={1}
                  cellColor="#6b7280"
                  sectionColor="#9ca3af"
                  fadeDistance={200}
                  infiniteGrid
                />
             )}
        </group>
      </Canvas>
    </div>
  );
};