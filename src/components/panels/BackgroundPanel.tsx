'use client';

import { useState } from 'react';
import { SOLID_COLORS, GRADIENT_PRESETS, COLOR_PALETTES } from '@/lib/constants';
import { Background } from '@/lib/types';

type TabType = 'solid' | 'gradient' | 'image';

interface BackgroundPanelProps {
  currentBackground: Background;
  onBackgroundChange: (background: Background) => void;
}

export default function BackgroundPanel({
  currentBackground,
  onBackgroundChange,
}: BackgroundPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('solid');
  const [customColor, setCustomColor] = useState('#1a1a2e');
  const [gradientColor1, setGradientColor1] = useState('#1a1a2e');
  const [gradientColor2, setGradientColor2] = useState('#16213e');

  const handleSolidColor = (color: string) => {
    setCustomColor(color);
    onBackgroundChange({ type: 'solid', value: color });
  };

  const handleGradient = (colors: string[]) => {
    setGradientColor1(colors[0]);
    setGradientColor2(colors[1]);
    onBackgroundChange({
      type: 'gradient',
      value: '',
      gradientColors: colors,
    });
  };

  const handleCustomGradient = () => {
    onBackgroundChange({
      type: 'gradient',
      value: '',
      gradientColors: [gradientColor1, gradientColor2],
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        onBackgroundChange({ type: 'image', value: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-72 bg-neutral-900 border-r border-neutral-800 flex flex-col h-full">
      <div className="p-4 border-b border-neutral-800">
        <h2 className="text-white font-semibold mb-3">Background</h2>
        <div className="flex gap-1 bg-neutral-800 p-1 rounded-lg">
          {(['solid', 'gradient', 'image'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors capitalize ${
                activeTab === tab
                  ? 'bg-neutral-700 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'solid' && (
          <div className="space-y-4">
            {/* Color Input */}
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">
                Custom Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={customColor}
                  onChange={(e) => handleSolidColor(e.target.value)}
                  className="w-12 h-10 rounded-lg cursor-pointer bg-neutral-800 border border-neutral-700"
                />
                <input
                  type="text"
                  value={customColor}
                  onChange={(e) => handleSolidColor(e.target.value)}
                  className="flex-1 bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700 focus:outline-none focus:border-green-500"
                />
              </div>
            </div>

            {/* Solid Colors */}
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">
                Solid Colors
              </label>
              <div className="grid grid-cols-5 gap-2">
                {SOLID_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleSolidColor(color)}
                    className={`aspect-square rounded-lg transition-transform hover:scale-110 ${
                      customColor === color
                        ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-neutral-900'
                        : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Color Palettes */}
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">
                Color Palettes
              </label>
              <div className="space-y-2">
                {COLOR_PALETTES.map((palette) => (
                  <div key={palette.id} className="space-y-1">
                    <span className="text-[10px] text-neutral-500">
                      {palette.name}
                    </span>
                    <div className="flex gap-1">
                      {palette.colors.map((color, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSolidColor(color)}
                          className="flex-1 h-8 rounded transition-transform hover:scale-105 first:rounded-l-lg last:rounded-r-lg"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gradient' && (
          <div className="space-y-4">
            {/* Custom Gradient */}
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">
                Custom Gradient
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="color"
                  value={gradientColor1}
                  onChange={(e) => setGradientColor1(e.target.value)}
                  className="w-12 h-10 rounded-lg cursor-pointer bg-neutral-800 border border-neutral-700"
                />
                <input
                  type="color"
                  value={gradientColor2}
                  onChange={(e) => setGradientColor2(e.target.value)}
                  className="w-12 h-10 rounded-lg cursor-pointer bg-neutral-800 border border-neutral-700"
                />
                <button
                  onClick={handleCustomGradient}
                  className="flex-1 bg-green-600 hover:bg-green-500 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Apply
                </button>
              </div>
              <div
                className="h-12 rounded-lg"
                style={{
                  background: `linear-gradient(180deg, ${gradientColor1}, ${gradientColor2})`,
                }}
              />
            </div>

            {/* Preset Gradients */}
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">
                Preset Gradients
              </label>
              <div className="grid grid-cols-2 gap-2">
                {GRADIENT_PRESETS.map((gradient) => (
                  <button
                    key={gradient.id}
                    onClick={() => handleGradient(gradient.colors)}
                    className="h-16 rounded-lg transition-transform hover:scale-105"
                    style={{
                      background: `linear-gradient(${gradient.direction}deg, ${gradient.colors[0]}, ${gradient.colors[1]})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'image' && (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-neutral-400 mb-2 block">
                Upload Image
              </label>
              <label className="block w-full py-8 border-2 border-dashed border-neutral-700 rounded-lg cursor-pointer hover:border-green-500 transition-colors">
                <div className="text-center">
                  <p className="text-neutral-400 text-sm">
                    Click to upload or drag & drop
                  </p>
                  <p className="text-neutral-500 text-xs mt-1">
                    PNG, JPG up to 10MB
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            {currentBackground.type === 'image' && (
              <div>
                <label className="text-xs text-neutral-400 mb-2 block">
                  Current Background
                </label>
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src={currentBackground.value}
                    alt="Background"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
