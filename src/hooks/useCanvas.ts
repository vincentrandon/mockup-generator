'use client';

import { useCallback, useRef, useState } from 'react';
import * as fabric from 'fabric';
import { v4 as uuidv4 } from 'uuid';
import { Background } from '@/lib/types';

export function useCanvas(canvasId: string) {
  const canvasRef = useRef<fabric.Canvas | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedObject, setSelectedObject] = useState<fabric.FabricObject | null>(null);
  const [zoom, setZoom] = useState(0.3);
  const [canvasSize, setCanvasSize] = useState({ width: 1320, height: 2868 });

  const initCanvas = useCallback((container: HTMLDivElement) => {
    containerRef.current = container;

    if (canvasRef.current) {
      canvasRef.current.dispose();
    }

    const canvas = new fabric.Canvas(canvasId, {
      width: canvasSize.width * zoom,
      height: canvasSize.height * zoom,
      backgroundColor: '#ffffff',
      selection: true,
      preserveObjectStacking: true,
    });

    canvas.setZoom(zoom);

    canvas.on('selection:created', (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    canvas.on('selection:updated', (e) => {
      setSelectedObject(e.selected?.[0] || null);
    });

    canvas.on('selection:cleared', () => {
      setSelectedObject(null);
    });

    canvasRef.current = canvas;
    return canvas;
  }, [canvasId, canvasSize, zoom]);

  const setBackground = useCallback((background: Background) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (background.type === 'solid') {
      canvas.backgroundColor = background.value;
      canvas.renderAll();
    } else if (background.type === 'gradient' && background.gradientColors) {
      const gradient = new fabric.Gradient({
        type: 'linear',
        coords: {
          x1: 0,
          y1: 0,
          x2: 0,
          y2: canvasSize.height,
        },
        colorStops: [
          { offset: 0, color: background.gradientColors[0] },
          { offset: 1, color: background.gradientColors[1] },
        ],
      });
      canvas.backgroundColor = gradient;
      canvas.renderAll();
    } else if (background.type === 'image') {
      fabric.FabricImage.fromURL(background.value).then((img) => {
        if (!img || !canvas) return;
        img.scaleToWidth(canvasSize.width);
        canvas.backgroundImage = img;
        canvas.renderAll();
      });
    }
  }, [canvasSize]);

  const addText = useCallback((options?: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const textContent = options?.text || 'Your Text Here';
    const text = new fabric.IText(textContent, {
      left: canvasSize.width / 2,
      top: canvasSize.height / 3,
      fontSize: 80,
      fontFamily: 'Inter',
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
  }, [canvasSize]);

  const addShape = useCallback((shapeType: string, options?: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let shape: fabric.FabricObject | null = null;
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
        shape = new fabric.Rect({
          ...baseOptions,
          width: 200,
          height: 200,
        });
        break;
      case 'rounded-rect':
        shape = new fabric.Rect({
          ...baseOptions,
          width: 200,
          height: 200,
          rx: 20,
          ry: 20,
        });
        break;
      case 'circle':
        shape = new fabric.Circle({
          ...baseOptions,
          radius: 100,
        });
        break;
      case 'triangle':
        shape = new fabric.Triangle({
          ...baseOptions,
          width: 200,
          height: 200,
        });
        break;
      case 'star':
        const points = createStarPoints(100, 50, 5);
        shape = new fabric.Polygon(points, {
          ...baseOptions,
        });
        break;
    }

    if (shape) {
      (shape as any).id = uuidv4();
      (shape as any).shapeType = shapeType;
      canvas.add(shape);
      canvas.setActiveObject(shape);
      canvas.renderAll();
    }
  }, [canvasSize]);

  const addDevice = useCallback((deviceType: string, screenshotUrl?: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Create device mockup group
    const deviceWidth = 380;
    const deviceHeight = 780;
    const screenWidth = 340;
    const screenHeight = 720;
    const cornerRadius = 50;

    // Device frame
    const frame = new fabric.Rect({
      width: deviceWidth,
      height: deviceHeight,
      fill: '#1a1a1a',
      rx: cornerRadius,
      ry: cornerRadius,
      originX: 'center',
      originY: 'center',
    });

    // Screen area
    const screen = new fabric.Rect({
      width: screenWidth,
      height: screenHeight,
      fill: '#000000',
      rx: 30,
      ry: 30,
      originX: 'center',
      originY: 'center',
    });

    // Dynamic island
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

    // If screenshot URL provided, load it into the device
    if (screenshotUrl) {
      addScreenshotToDevice(group, screenshotUrl);
    }
  }, [canvasSize]);

  const addScreenshotToDevice = useCallback((deviceGroup: fabric.Group, imageUrl: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    fabric.FabricImage.fromURL(imageUrl).then((img) => {
      if (!img) return;

      // Scale image to fit screen
      const screenWidth = 340;
      const screenHeight = 720;

      img.scaleToWidth(screenWidth);
      if ((img.getScaledHeight()) > screenHeight) {
        img.scaleToHeight(screenHeight);
      }

      img.set({
        originX: 'center',
        originY: 'center',
        clipPath: new fabric.Rect({
          width: screenWidth,
          height: screenHeight,
          rx: 30,
          ry: 30,
          originX: 'center',
          originY: 'center',
        }),
      });

      // Remove old screenshot if exists
      const objects = deviceGroup.getObjects();
      const oldScreenshot = objects.find((obj: any) => obj.isScreenshot);
      if (oldScreenshot) {
        deviceGroup.remove(oldScreenshot);
      }

      (img as any).isScreenshot = true;
      deviceGroup.add(img);
      canvas.renderAll();
    });
  }, []);

  const addImage = useCallback((imageUrl: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    fabric.FabricImage.fromURL(imageUrl).then((img) => {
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
  }, [canvasSize]);

  const deleteSelected = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const activeObjects = canvas.getActiveObjects();
    if (activeObjects.length > 0) {
      activeObjects.forEach((obj) => canvas.remove(obj));
      canvas.discardActiveObject();
      canvas.renderAll();
      setSelectedObject(null);
    }
  }, []);

  const duplicateSelected = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedObject) return;

    selectedObject.clone().then((cloned: fabric.FabricObject) => {
      cloned.set({
        left: (cloned.left || 0) + 50,
        top: (cloned.top || 0) + 50,
      });
      (cloned as any).id = uuidv4();
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
      canvas.renderAll();
    });
  }, [selectedObject]);

  const bringForward = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedObject) return;
    canvas.bringObjectForward(selectedObject);
    canvas.renderAll();
  }, [selectedObject]);

  const sendBackward = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedObject) return;
    canvas.sendObjectBackwards(selectedObject);
    canvas.renderAll();
  }, [selectedObject]);

  const updateSelectedObject = useCallback((properties: Partial<fabric.FabricObject>) => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedObject) return;

    selectedObject.set(properties);
    canvas.renderAll();
  }, [selectedObject]);

  const exportCanvas = useCallback((format: 'png' | 'jpeg' = 'png', quality = 1) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const currentZoom = canvas.getZoom();
    canvas.setZoom(1);
    canvas.setDimensions({ width: canvasSize.width, height: canvasSize.height });

    const dataUrl = canvas.toDataURL({
      format,
      quality,
      multiplier: 1,
    });

    canvas.setZoom(currentZoom);
    canvas.setDimensions({
      width: canvasSize.width * currentZoom,
      height: canvasSize.height * currentZoom
    });

    return dataUrl;
  }, [canvasSize]);

  const setZoomLevel = useCallback((newZoom: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setZoom(newZoom);
    canvas.setZoom(newZoom);
    canvas.setDimensions({
      width: canvasSize.width * newZoom,
      height: canvasSize.height * newZoom
    });
    canvas.renderAll();
  }, [canvasSize]);

  const loadTemplate = useCallback((templateData: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.clear();

    if (templateData.background) {
      setBackground(templateData.background);
    }
  }, [setBackground]);

  const getCanvasJSON = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.toJSON();
  }, []);

  return {
    canvasRef,
    containerRef,
    selectedObject,
    zoom,
    canvasSize,
    initCanvas,
    setBackground,
    addText,
    addShape,
    addDevice,
    addImage,
    addScreenshotToDevice,
    deleteSelected,
    duplicateSelected,
    bringForward,
    sendBackward,
    updateSelectedObject,
    exportCanvas,
    setZoomLevel,
    setCanvasSize,
    loadTemplate,
    getCanvasJSON,
  };
}

// Helper function to create star points
function createStarPoints(outerRadius: number, innerRadius: number, points: number) {
  const step = Math.PI / points;
  const starPoints = [];

  for (let i = 0; i < 2 * points; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = i * step - Math.PI / 2;
    starPoints.push({
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle),
    });
  }

  return starPoints;
}
