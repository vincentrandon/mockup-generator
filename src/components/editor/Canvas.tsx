'use client';

import { useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Background } from '@/lib/types';

interface CanvasProps {
  onCanvasReady: (canvasApi: CanvasApi) => void;
}

export interface CanvasApi {
  selectedObject: any;
  zoom: number;
  canvasSize: { width: number; height: number };
  setBackground: (bg: Background) => void;
  addText: (options?: any) => void;
  addShape: (shapeType: string, options?: any) => void;
  addDevice: (deviceType: string, screenshotUrl?: string) => void;
  addImage: (imageUrl: string) => void;
  addScreenshotToDevice: (deviceGroup: any, imageUrl: string) => void;
  deleteSelected: () => void;
  duplicateSelected: () => void;
  bringForward: () => void;
  sendBackward: () => void;
  updateSelectedObject: (properties: any) => void;
  exportCanvas: (format?: 'png' | 'jpeg', quality?: number) => string | null;
  setZoomLevel: (zoom: number) => void;
}

export default function Canvas({ onCanvasReady }: CanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<any>(null);
  const fabricRef = useRef<any>(null);
  const [selectedObject, setSelectedObject] = useState<any>(null);
  const [zoom, setZoom] = useState(0.3);
  const [isReady, setIsReady] = useState(false);
  const canvasSize = { width: 1320, height: 2868 };

  // Dynamic import of fabric.js - MUST be in useEffect for Next.js
  useEffect(() => {
    const initFabric = async () => {
      // Dynamic import - only loads on client side
      const fabric = await import('fabric');
      fabricRef.current = fabric;

      const canvas = new fabric.Canvas('main-canvas', {
        width: canvasSize.width * zoom,
        height: canvasSize.height * zoom,
        backgroundColor: '#1a1a2e',
        selection: true,
        preserveObjectStacking: true,
      });

      canvas.setZoom(zoom);

      canvas.on('selection:created', (e: any) => {
        setSelectedObject(e.selected?.[0] || null);
      });

      canvas.on('selection:updated', (e: any) => {
        setSelectedObject(e.selected?.[0] || null);
      });

      canvas.on('selection:cleared', () => {
        setSelectedObject(null);
      });

      canvasRef.current = canvas;
      setIsReady(true);

      // Set initial gradient background
      const gradient = new fabric.Gradient({
        type: 'linear',
        coords: { x1: 0, y1: 0, x2: 0, y2: canvasSize.height },
        colorStops: [
          { offset: 0, color: '#1a1a2e' },
          { offset: 1, color: '#16213e' },
        ],
      });
      canvas.backgroundColor = gradient;
      canvas.renderAll();
    };

    initFabric();

    return () => {
      if (canvasRef.current) {
        canvasRef.current.dispose();
      }
    };
  }, []);

  // Create and pass API to parent when ready
  useEffect(() => {
    if (!isReady || !canvasRef.current || !fabricRef.current) return;

    const fabric = fabricRef.current;
    const canvas = canvasRef.current;

    const api: CanvasApi = {
      selectedObject,
      zoom,
      canvasSize,

      setBackground: (background: Background) => {
        if (background.type === 'solid') {
          canvas.backgroundColor = background.value;
          canvas.renderAll();
        } else if (background.type === 'gradient' && background.gradientColors) {
          const gradient = new fabric.Gradient({
            type: 'linear',
            coords: { x1: 0, y1: 0, x2: 0, y2: canvasSize.height },
            colorStops: [
              { offset: 0, color: background.gradientColors[0] },
              { offset: 1, color: background.gradientColors[1] },
            ],
          });
          canvas.backgroundColor = gradient;
          canvas.renderAll();
        } else if (background.type === 'image') {
          fabric.FabricImage.fromURL(background.value).then((img: any) => {
            if (!img) return;
            img.scaleToWidth(canvasSize.width);
            canvas.backgroundImage = img;
            canvas.renderAll();
          });
        }
      },

      addText: (options?: any) => {
        const textContent = options?.text || 'Your Text Here';
        const text = new fabric.IText(textContent, {
          left: canvasSize.width / 2,
          top: canvasSize.height / 3,
          fontSize: 80,
          fontFamily: 'Inter, sans-serif',
          fontWeight: '600',
          fill: '#ffffff',
          originX: 'center',
          originY: 'center',
          ...options,
        });
        (text as any).id = uuidv4();
        canvas.add(text);
        canvas.setActiveObject(text);
        canvas.renderAll();
      },

      addShape: (shapeType: string, options?: any) => {
        let shape: any = null;
        const baseOptions = {
          left: canvasSize.width / 2,
          top: canvasSize.height / 2,
          fill: '#4ade80',
          originX: 'center' as const,
          originY: 'center' as const,
          ...options,
        };

        switch (shapeType) {
          case 'rectangle':
            shape = new fabric.Rect({ ...baseOptions, width: 200, height: 200 });
            break;
          case 'rounded-rect':
            shape = new fabric.Rect({ ...baseOptions, width: 200, height: 200, rx: 20, ry: 20 });
            break;
          case 'circle':
            shape = new fabric.Circle({ ...baseOptions, radius: 100 });
            break;
          case 'triangle':
            shape = new fabric.Triangle({ ...baseOptions, width: 200, height: 200 });
            break;
        }

        if (shape) {
          (shape as any).id = uuidv4();
          canvas.add(shape);
          canvas.setActiveObject(shape);
          canvas.renderAll();
        }
      },

      addDevice: (deviceType: string, screenshotUrl?: string) => {
        const deviceWidth = 380;
        const deviceHeight = 780;
        const screenWidth = 340;
        const screenHeight = 720;

        const frame = new fabric.Rect({
          width: deviceWidth,
          height: deviceHeight,
          fill: '#1a1a1a',
          rx: 50,
          ry: 50,
          originX: 'center',
          originY: 'center',
        });

        const screen = new fabric.Rect({
          width: screenWidth,
          height: screenHeight,
          fill: '#000000',
          rx: 30,
          ry: 30,
          originX: 'center',
          originY: 'center',
        });

        const dynamicIsland = new fabric.Rect({
          width: 120,
          height: 35,
          fill: '#000000',
          rx: 17,
          ry: 17,
          originX: 'center',
          originY: 'center',
          top: -screenHeight / 2 + 40,
        });

        const group = new fabric.Group([frame, screen, dynamicIsland], {
          left: canvasSize.width / 2,
          top: canvasSize.height / 2,
          originX: 'center',
          originY: 'center',
        });

        (group as any).id = uuidv4();
        (group as any).deviceType = deviceType;
        (group as any).isDevice = true;

        canvas.add(group);
        canvas.setActiveObject(group);
        canvas.renderAll();
      },

      addImage: (imageUrl: string) => {
        fabric.FabricImage.fromURL(imageUrl).then((img: any) => {
          if (!img) return;
          img.scaleToWidth(Math.min(400, canvasSize.width * 0.3));
          img.set({
            left: canvasSize.width / 2,
            top: canvasSize.height / 2,
            originX: 'center',
            originY: 'center',
          });
          (img as any).id = uuidv4();
          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();
        });
      },

      addScreenshotToDevice: (deviceGroup: any, imageUrl: string) => {
        fabric.FabricImage.fromURL(imageUrl).then((img: any) => {
          if (!img) return;
          img.scaleToWidth(340);
          img.set({ originX: 'center', originY: 'center' });
          (img as any).isScreenshot = true;
          deviceGroup.add(img);
          canvas.renderAll();
        });
      },

      deleteSelected: () => {
        const activeObjects = canvas.getActiveObjects();
        if (activeObjects.length > 0) {
          activeObjects.forEach((obj: any) => canvas.remove(obj));
          canvas.discardActiveObject();
          canvas.renderAll();
          setSelectedObject(null);
        }
      },

      duplicateSelected: () => {
        if (!selectedObject) return;
        selectedObject.clone().then((cloned: any) => {
          cloned.set({ left: (cloned.left || 0) + 50, top: (cloned.top || 0) + 50 });
          (cloned as any).id = uuidv4();
          canvas.add(cloned);
          canvas.setActiveObject(cloned);
          canvas.renderAll();
        });
      },

      bringForward: () => {
        if (!selectedObject) return;
        canvas.bringObjectForward(selectedObject);
        canvas.renderAll();
      },

      sendBackward: () => {
        if (!selectedObject) return;
        canvas.sendObjectBackwards(selectedObject);
        canvas.renderAll();
      },

      updateSelectedObject: (properties: any) => {
        if (!selectedObject) return;
        selectedObject.set(properties);
        canvas.renderAll();
      },

      exportCanvas: (format: 'png' | 'jpeg' = 'png', quality = 1) => {
        const currentZoom = canvas.getZoom();
        canvas.setZoom(1);
        canvas.setDimensions({ width: canvasSize.width, height: canvasSize.height });

        const dataUrl = canvas.toDataURL({ format, quality, multiplier: 1 });

        canvas.setZoom(currentZoom);
        canvas.setDimensions({
          width: canvasSize.width * currentZoom,
          height: canvasSize.height * currentZoom,
        });

        return dataUrl;
      },

      setZoomLevel: (newZoom: number) => {
        setZoom(newZoom);
        canvas.setZoom(newZoom);
        canvas.setDimensions({
          width: canvasSize.width * newZoom,
          height: canvasSize.height * newZoom,
        });
        canvas.renderAll();
      },
    };

    onCanvasReady(api);
  }, [isReady, selectedObject, zoom, onCanvasReady]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-auto bg-neutral-900 flex items-center justify-center p-8"
    >
      <div className="shadow-2xl rounded-lg overflow-hidden">
        <canvas id="main-canvas" />
      </div>
    </div>
  );
}
