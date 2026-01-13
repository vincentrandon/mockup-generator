// Types pour l'application Mockup Generator

export interface Template {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  slides: Slide[];
}

export interface Slide {
  id: string;
  background: Background;
  elements: CanvasElement[];
}

export interface Background {
  type: 'solid' | 'gradient' | 'image';
  value: string;
  gradientColors?: string[];
  gradientDirection?: number;
}

export interface CanvasElement {
  id: string;
  type: 'text' | 'device' | 'shape' | 'image' | 'icon';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  locked: boolean;
  // Text specific
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  fontStyle?: string;
  textAlign?: string;
  lineHeight?: number;
  fill?: string;
  // Device specific
  deviceType?: DeviceType;
  screenshotUrl?: string;
  deviceColor?: string;
  // Shape specific
  shapeType?: ShapeType;
  stroke?: string;
  strokeWidth?: number;
  // Image specific
  src?: string;
  // Shadow
  shadow?: {
    color: string;
    blur: number;
    offsetX: number;
    offsetY: number;
  };
}

export type DeviceType =
  | 'iphone-17-pro-max'
  | 'iphone-17-air'
  | 'iphone-17'
  | 'iphone-16-pro'
  | 'iphone-15'
  | 'ipad-pro'
  | 'android';

export type ShapeType =
  | 'rectangle'
  | 'circle'
  | 'triangle'
  | 'star'
  | 'arrow'
  | 'blob';

export interface ColorPalette {
  id: string;
  name: string;
  colors: string[];
}

export interface Font {
  family: string;
  weights: string[];
  category: string;
}

export interface ExportSettings {
  format: 'png' | 'jpg';
  quality: number;
  scale: number;
  width: number;
  height: number;
}

export const CANVAS_SIZES = {
  'iphone-6.9': { width: 1320, height: 2868, label: 'iPhone 6.9"' },
  'iphone-6.7': { width: 1290, height: 2796, label: 'iPhone 6.7"' },
  'iphone-6.5': { width: 1284, height: 2778, label: 'iPhone 6.5"' },
  'iphone-5.5': { width: 1242, height: 2208, label: 'iPhone 5.5"' },
  'ipad-13': { width: 2048, height: 2732, label: 'iPad 13"' },
  'ipad-12.9': { width: 2048, height: 2732, label: 'iPad 12.9"' },
  'android': { width: 1080, height: 1920, label: 'Android Phone' },
} as const;

export type CanvasSize = keyof typeof CANVAS_SIZES;
