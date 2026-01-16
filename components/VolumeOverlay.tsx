import React from 'react';
import { Dimensions } from '../types';
import { X } from 'lucide-react';

interface VolumeOverlayProps {
  dimensions: Dimensions;
  isVisible: boolean;
  onClose?: () => void;
}

export const VolumeOverlay: React.FC<VolumeOverlayProps> = ({ dimensions, isVisible }) => {
  if (!isVisible) return null;

  const { length, width, height } = dimensions;
  const volume = length * width * height;

  return (
    <div className="absolute top-4 right-4 md:right-8 w-72 md:w-80 bg-emerald-900/90 backdrop-blur-md border border-emerald-500/50 rounded-xl shadow-2xl overflow-hidden transition-all animate-fade-in-up z-20">
      <div className="bg-emerald-800/80 p-3 border-b border-emerald-600/50 flex justify-between items-center">
        <h3 className="font-bold text-white flex items-center gap-2">
          Tính thể tích hình hộp
        </h3>
      </div>
      
      <div className="p-5 space-y-4 text-emerald-50">
        <div>
          <p className="text-xs uppercase tracking-widest opacity-70 mb-1">Công thức</p>
          <div className="text-2xl font-bold font-serif italic text-center bg-emerald-950/50 rounded-lg p-3 border border-emerald-500/30">
            V = d × r × c
          </div>
          <p className="text-xs mt-2 text-center opacity-80">
            (Dài × Rộng × Cao)
          </p>
        </div>

        <div className="border-t border-emerald-600/30 pt-4">
          <p className="text-xs uppercase tracking-widest opacity-70 mb-2">Cách tính</p>
          <div className="flex flex-col gap-1 font-mono text-lg">
             <div className="flex justify-between">
                <span>V =</span>
                <span>{length} × {width} × {height}</span>
             </div>
             <div className="flex justify-end border-t border-emerald-400/30 pt-1 mt-1 font-bold text-yellow-300 text-xl">
                = {volume.toLocaleString()} dm³
             </div>
          </div>
        </div>

        <div className="text-[10px] text-center italic opacity-60 bg-emerald-950/30 p-2 rounded">
          Lưu ý: Đơn vị thể tích được tính là đề-xi-mét khối (dm³)
        </div>
      </div>
    </div>
  );
};