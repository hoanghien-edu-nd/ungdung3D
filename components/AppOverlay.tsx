import React from 'react';
import { Grid } from 'lucide-react';
import { ViewOptions } from '../types';

interface AppOverlayProps {
  viewOptions: ViewOptions;
  setViewOptions: (opt: ViewOptions) => void;
}

export const AppOverlay: React.FC<AppOverlayProps> = ({ viewOptions, setViewOptions }) => {
  return (
    <>
      {/* Credits - Top Center (Offset by sidebar on desktop) */}
      {/* Placed at z-5 to be above canvas but below z-10 panels */}
      <div className="absolute top-3 left-0 md:left-80 right-0 flex justify-center pointer-events-none z-[5]">
        <span className="text-slate-500/60 text-sm italic font-medium select-none px-3 py-1 rounded-full bg-gray-900/10 backdrop-blur-[1px]">
          Được tạo bởi: Hoàng Hiền - T.H EDU - @2026
        </span>
      </div>

      {/* Grid Toggle - Bottom Right */}
      <div className="absolute bottom-16 right-4 z-20">
        <button
          onClick={() => setViewOptions({ ...viewOptions, showGrid: !viewOptions.showGrid })}
          className={`p-3 rounded-full shadow-lg transition-all ${
            viewOptions.showGrid 
              ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-600'
          }`}
          title="Bật/Tắt lưới tọa độ"
        >
          <Grid className="w-6 h-6" />
        </button>
      </div>

      {/* Footer Tip - Fixed Bottom */}
      <div className="absolute bottom-0 left-0 w-full bg-slate-900/80 backdrop-blur text-slate-400 text-xs py-2 px-4 text-center border-t border-slate-700 z-30 select-none">
        Mẹo: Giữ và xoay chuột trái để xem các mặt. Ấn giữ chuột phải để kéo vị trí khung hình (Pan).
      </div>
    </>
  );
};