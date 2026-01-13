'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { saveAs } from 'file-saver';
import SidebarNav, { PanelType } from '@/components/panels/SidebarNav';
import TemplatesPanel from '@/components/panels/TemplatesPanel';
import ElementsPanel from '@/components/panels/ElementsPanel';
import TextPanel from '@/components/panels/TextPanel';
import BackgroundPanel from '@/components/panels/BackgroundPanel';
import UploadsPanel from '@/components/panels/UploadsPanel';
import Toolbar from '@/components/editor/Toolbar';
import { Background } from '@/lib/types';
import type { CanvasApi } from '@/components/editor/Canvas';

// Dynamic import for Canvas to avoid SSR issues with fabric.js
const Canvas = dynamic(() => import('@/components/editor/Canvas'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 bg-neutral-900 flex items-center justify-center">
      <div className="text-neutral-500">Loading editor...</div>
    </div>
  ),
});

export default function Home() {
  const [activePanel, setActivePanel] = useState<PanelType>('templates');
  const [canvasApi, setCanvasApi] = useState<CanvasApi | null>(null);
  const [currentBackground, setCurrentBackground] = useState<Background>({
    type: 'gradient',
    value: '',
    gradientColors: ['#1a1a2e', '#16213e'],
  });

  const handleCanvasReady = useCallback((api: CanvasApi) => {
    setCanvasApi(api);
  }, []);

  const handleBackgroundChange = useCallback((background: Background) => {
    setCurrentBackground(background);
    canvasApi?.setBackground(background);
  }, [canvasApi]);

  const handleSelectTemplate = useCallback((template: any) => {
    if (template.background) {
      handleBackgroundChange(template.background);
    }
    // Add default text based on template
    canvasApi?.addText({
      text: template.name,
      fontSize: 100,
      fontWeight: '700',
      fill: template.preview?.textColor || '#ffffff',
    });
  }, [canvasApi, handleBackgroundChange]);

  const handleExport = useCallback(() => {
    if (!canvasApi) return;

    const dataUrl = canvasApi.exportCanvas('png', 1);
    if (dataUrl) {
      // Convert data URL to blob and save
      fetch(dataUrl)
        .then((res) => res.blob())
        .then((blob) => {
          saveAs(blob, `mockup-${Date.now()}.png`);
        });
    }
  }, [canvasApi]);

  const handleAddScreenshot = useCallback((imageUrl: string) => {
    // Find selected device and add screenshot to it
    const selectedObj = canvasApi?.selectedObject;
    if (selectedObj && (selectedObj as any).isDevice) {
      canvasApi?.addScreenshotToDevice(selectedObj as any, imageUrl);
    } else {
      // If no device selected, add a new device with the screenshot
      canvasApi?.addDevice('iphone-17-pro-max', imageUrl);
    }
  }, [canvasApi]);

  return (
    <div className="h-screen flex flex-col bg-neutral-950">
      {/* Header */}
      <header className="h-14 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <h1 className="text-white font-semibold">MockupGen</h1>
        </div>
        <div className="flex items-center gap-2">
          <select className="bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700">
            <option value="iphone-6.9">iPhone 6.9&quot;</option>
            <option value="iphone-6.7">iPhone 6.7&quot;</option>
            <option value="iphone-6.5">iPhone 6.5&quot;</option>
            <option value="ipad-13">iPad 13&quot;</option>
          </select>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <SidebarNav activePanel={activePanel} onPanelChange={setActivePanel} />

        {/* Panel Content */}
        {activePanel === 'templates' && (
          <TemplatesPanel onSelectTemplate={handleSelectTemplate} />
        )}
        {activePanel === 'elements' && (
          <ElementsPanel
            onAddDevice={(deviceId) => canvasApi?.addDevice(deviceId)}
            onAddShape={(shapeId) => canvasApi?.addShape(shapeId)}
            onAddIcon={(iconId) => console.log('Add icon:', iconId)}
          />
        )}
        {activePanel === 'text' && (
          <TextPanel
            selectedObject={canvasApi?.selectedObject}
            onAddText={() => canvasApi?.addText()}
            onUpdateText={(props) => canvasApi?.updateSelectedObject(props)}
          />
        )}
        {activePanel === 'background' && (
          <BackgroundPanel
            currentBackground={currentBackground}
            onBackgroundChange={handleBackgroundChange}
          />
        )}
        {activePanel === 'uploads' && (
          <UploadsPanel
            onAddScreenshot={handleAddScreenshot}
            onAddImage={(url) => canvasApi?.addImage(url)}
          />
        )}

        {/* Canvas Area */}
        <div className="flex-1 flex flex-col">
          <Toolbar
            zoom={canvasApi?.zoom || 0.3}
            onZoomChange={(z) => canvasApi?.setZoomLevel(z)}
            onDelete={() => canvasApi?.deleteSelected()}
            onDuplicate={() => canvasApi?.duplicateSelected()}
            onBringForward={() => canvasApi?.bringForward()}
            onSendBackward={() => canvasApi?.sendBackward()}
            onExport={handleExport}
            hasSelection={!!canvasApi?.selectedObject}
          />
          <Canvas onCanvasReady={handleCanvasReady} />
        </div>
      </div>
    </div>
  );
}
