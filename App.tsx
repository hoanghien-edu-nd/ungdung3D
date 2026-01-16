import React, { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { Scene } from './components/Scene';
import { VolumeOverlay } from './components/VolumeOverlay';
import { AppOverlay } from './components/AppOverlay';
import { Dimensions, Tab, ViewOptions } from './types';

const App: React.FC = () => {
  // State
  const [dimensions, setDimensions] = useState<Dimensions>({
    length: 20,
    width: 20,
    height: 15,
  });

  const [unfoldProgress, setUnfoldProgress] = useState(0); // 0 to 1
  const [isAutoUnfolding, setIsAutoUnfolding] = useState(false);
  const [unfoldSpeed, setUnfoldSpeed] = useState(1);
  
  const [activeTab, setActiveTab] = useState<Tab>('explore');

  const [viewOptions, setViewOptions] = useState<ViewOptions>({
    showVertices: false,
    showEdges: false,
    showFaces: true,
    showGrid: true,
  });

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-950 flex flex-col md:flex-row">
      {/* 3D Viewport - Takes full space, sits behind UI */}
      <div className="absolute inset-0 z-0">
        <Scene
          dimensions={dimensions}
          unfoldProgress={unfoldProgress}
          viewOptions={viewOptions}
        />
      </div>

      {/* Control Panel (Sidebar) */}
      <ControlPanel
        dimensions={dimensions}
        setDimensions={setDimensions}
        unfoldProgress={unfoldProgress}
        setUnfoldProgress={setUnfoldProgress}
        viewOptions={viewOptions}
        setViewOptions={setViewOptions}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAutoUnfolding={isAutoUnfolding}
        setIsAutoUnfolding={setIsAutoUnfolding}
        unfoldSpeed={unfoldSpeed}
        setUnfoldSpeed={setUnfoldSpeed}
      />

      {/* Right Side Overlay (Volume) */}
      <VolumeOverlay 
        dimensions={dimensions} 
        isVisible={activeTab === 'volume'} 
      />

      {/* Misc Overlays (Grid toggle, Footer) */}
      <AppOverlay viewOptions={viewOptions} setViewOptions={setViewOptions} />
    </div>
  );
};

export default App;