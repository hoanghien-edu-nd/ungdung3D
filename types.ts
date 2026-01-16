export interface Dimensions {
  length: number; // d (x-axis)
  width: number;  // r (z-axis/depth)
  height: number; // c (y-axis)
}

export interface ViewOptions {
  showVertices: boolean;
  showEdges: boolean;
  showFaces: boolean;
  showGrid: boolean;
}

export type Tab = 'explore' | 'volume';

export interface FaceConfig {
  name: string;
  color: string;
  label: string;
}

export const FACE_CONFIGS: Record<string, FaceConfig> = {
  front: { name: 'front', color: '#EF4444', label: 'Trước' }, // Red-500
  back: { name: 'back', color: '#F97316', label: 'Sau' },   // Orange-500
  left: { name: 'left', color: '#3B82F6', label: 'Trái' },   // Blue-500
  right: { name: 'right', color: '#10B981', label: 'Phải' },  // Emerald-500
  top: { name: 'top', color: '#EAB308', label: 'Trên' },     // Yellow-500
  bottom: { name: 'bottom', color: '#8B5CF6', label: 'Dưới' }, // Violet-500
};