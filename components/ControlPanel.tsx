import React, { useEffect, useRef } from 'react';
import { Dimensions, Tab, ViewOptions } from '../types';
import { 
  Maximize, 
  Box, 
  Play, 
  Pause, 
  Eye,
  Calculator
} from 'lucide-react';

interface ControlPanelProps {
  dimensions: Dimensions;
  setDimensions: (d: Dimensions) => void;
  unfoldProgress: number;
  setUnfoldProgress: (val: number) => void;
  viewOptions: ViewOptions;
  setViewOptions: (opt: ViewOptions) => void;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  isAutoUnfolding: boolean;
  setIsAutoUnfolding: (val: boolean) => void;
  unfoldSpeed: number;
  setUnfoldSpeed: (val: number) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  dimensions,
  setDimensions,
  unfoldProgress,
  setUnfoldProgress,
  viewOptions,
  setViewOptions,
  activeTab,
  setActiveTab,
  isAutoUnfolding,
  setIsAutoUnfolding,
  unfoldSpeed,
  setUnfoldSpeed,
}) => {
  const autoRef = useRef<number>();

  const handleSetCube = () => {
    setDimensions({ length: 15, width: 15, height: 15 });
    // Also reset unfold if desired, but not strictly required
  };

  const toggleViewOption = (key: keyof ViewOptions) => {
    setViewOptions({ ...viewOptions, [key]: !viewOptions[key] });
  };

  // Auto unfold logic
  useEffect(() => {
    let direction = 1; // 1 for opening, -1 for closing
    let lastTime = performance.now();

    const animate = (time: number) => {
      if (!isAutoUnfolding) return;

      const delta = (time - lastTime) / 1000; // seconds
      lastTime = time;

      // Calculate step based on speed (0.5x to 2x)
      // Base speed: full cycle in ~3 seconds -> 0.33 per second
      const step = 0.33 * unfoldSpeed * delta * direction;
      
      setUnfoldProgress((prev) => {
        let next = prev + step;
        if (next >= 1) {
          next = 1;
          direction = -1; // Switch to closing
        } else if (next <= 0) {
          next = 0;
          direction = 1; // Switch to opening
        }
        return next;
      });

      autoRef.current = requestAnimationFrame(animate);
    };

    if (isAutoUnfolding) {
      lastTime = performance.now();
      autoRef.current = requestAnimationFrame(animate);
    } else {
      if (autoRef.current) cancelAnimationFrame(autoRef.current);
    }

    return () => {
      if (autoRef.current) cancelAnimationFrame(autoRef.current);
    };
  }, [isAutoUnfolding, unfoldSpeed, setUnfoldProgress]);


  return (
    <div className="absolute top-0 left-0 h-full w-full md:w-80 bg-slate-900/95 backdrop-blur-md border-r border-slate-700 text-slate-100 flex flex-col z-10 overflow-y-auto custom-scrollbar shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex items-center space-x-2 bg-slate-800">
        <Box className="w-6 h-6 text-indigo-400" />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          Hình học 3D
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex p-2 gap-2 bg-slate-900">
        <button
          onClick={() => setActiveTab('explore')}
          className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center space-x-2 transition-all duration-200 ${
            activeTab === 'explore'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <Maximize className="w-4 h-4" />
          <span>Khám phá</span>
        </button>
        <button
          onClick={() => setActiveTab('volume')}
          className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center space-x-2 transition-all duration-200 ${
            activeTab === 'volume'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Thể tích</span>
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-8 flex-1">
        
        {/* 1. Dimensions */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center">
            <Box className="w-4 h-4 mr-2" /> Kích thước
          </h2>
          
          <div className="space-y-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm text-slate-300">Chiều dài (d)</label>
                <span className="text-sm font-mono text-indigo-400">{dimensions.length}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={dimensions.length}
                onChange={(e) => setDimensions({...dimensions, length: Number(e.target.value)})}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm text-slate-300">Chiều rộng (r)</label>
                <span className="text-sm font-mono text-indigo-400">{dimensions.width}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={dimensions.width}
                onChange={(e) => setDimensions({...dimensions, width: Number(e.target.value)})}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm text-slate-300">Chiều cao (c)</label>
                <span className="text-sm font-mono text-indigo-400">{dimensions.height}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={dimensions.height}
                onChange={(e) => setDimensions({...dimensions, height: Number(e.target.value)})}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <button
              onClick={handleSetCube}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm rounded-lg transition-colors flex items-center justify-center space-x-2 border border-slate-600"
            >
              <Box className="w-4 h-4" />
              <span>Đặt về lập phương 15×15×15</span>
            </button>
          </div>
        </div>

        {/* 2. Unfold */}
        <div className="space-y-4">
           <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center">
            <Maximize className="w-4 h-4 mr-2" /> Mở hình (Net)
          </h2>
          
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-4">
             <div>
              <div className="flex justify-between mb-1">
                <label className="text-sm text-slate-300">Tiến độ</label>
                <span className="text-sm font-mono text-cyan-400">{Math.round(unfoldProgress * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={unfoldProgress}
                onChange={(e) => {
                  setIsAutoUnfolding(false);
                  setUnfoldProgress(Number(e.target.value));
                }}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsAutoUnfolding(!isAutoUnfolding)}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors ${
                  isAutoUnfolding 
                    ? 'bg-rose-600 hover:bg-rose-700 text-white' 
                    : 'bg-cyan-600 hover:bg-cyan-700 text-white'
                }`}
              >
                {isAutoUnfolding ? <Pause className="w-4 h-4"/> : <Play className="w-4 h-4"/>}
                <span>{isAutoUnfolding ? 'Dừng' : 'Tự động'}</span>
              </button>
            </div>

             {/* Speed Control */}
            <div className={`transition-opacity duration-300 ${isAutoUnfolding || unfoldProgress > 0 ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
               <div className="flex justify-between mb-1">
                <label className="text-xs text-slate-400">Tốc độ ({unfoldSpeed}x)</label>
              </div>
               <input
                type="range"
                min="0.5"
                max="2"
                step="0.5"
                value={unfoldSpeed}
                onChange={(e) => setUnfoldSpeed(Number(e.target.value))}
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-slate-400"
              />
            </div>
          </div>
        </div>

        {/* 3. Visibility */}
        <div className="space-y-4">
           <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center">
            <Eye className="w-4 h-4 mr-2" /> Hiển thị
          </h2>
          
          <div className="grid grid-cols-3 gap-2">
             <button
              onClick={() => toggleViewOption('showVertices')}
              className={`p-2 rounded-lg text-sm border transition-all ${
                viewOptions.showVertices 
                  ? 'bg-slate-700 border-red-500 text-white shadow-sm shadow-red-500/20' 
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-750'
              }`}
             >
               Đỉnh
             </button>
             <button
              onClick={() => toggleViewOption('showEdges')}
              className={`p-2 rounded-lg text-sm border transition-all ${
                viewOptions.showEdges 
                  ? 'bg-slate-700 border-red-500 text-white shadow-sm shadow-red-500/20' 
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-750'
              }`}
             >
               Cạnh
             </button>
             <button
              onClick={() => toggleViewOption('showFaces')}
              className={`p-2 rounded-lg text-sm border transition-all ${
                viewOptions.showFaces 
                  ? 'bg-slate-700 border-yellow-500 text-white shadow-sm shadow-yellow-500/20' 
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-750'
              }`}
             >
               Mặt
             </button>
          </div>
        </div>

      </div>

      {/* Footer Branding */}
      <div className="p-4 border-t border-slate-800 text-center">
        <p className="text-xs text-slate-500">Giáo dục Tiểu học &copy; 2024</p>
      </div>
    </div>
  );
};