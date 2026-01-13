'use client';

import { useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
} from 'lucide-react';
import { FONTS, SOLID_COLORS } from '@/lib/constants';

interface TextPanelProps {
  selectedObject: any;
  onAddText: () => void;
  onUpdateText: (properties: any) => void;
}

export default function TextPanel({
  selectedObject,
  onAddText,
  onUpdateText,
}: TextPanelProps) {
  const [activeTab, setActiveTab] = useState<'font' | 'color'>('font');

  const isTextSelected = selectedObject?.type === 'i-text' || selectedObject?.type === 'text';

  return (
    <div className="w-72 bg-neutral-900 border-r border-neutral-800 flex flex-col h-full">
      <div className="p-4 border-b border-neutral-800">
        <h2 className="text-white font-semibold mb-3">Text</h2>
        <button
          onClick={onAddText}
          className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg flex items-center justify-center gap-2 text-white font-medium transition-colors"
        >
          <Plus size={18} />
          Add Text
        </button>
      </div>

      {isTextSelected && (
        <>
          <div className="p-4 border-b border-neutral-800">
            <div className="flex gap-1 bg-neutral-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('font')}
                className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors ${
                  activeTab === 'font'
                    ? 'bg-neutral-700 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Font
              </button>
              <button
                onClick={() => setActiveTab('color')}
                className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors ${
                  activeTab === 'color'
                    ? 'bg-neutral-700 text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Color
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === 'font' && (
              <div className="space-y-4">
                {/* Font Family */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Font Family
                  </label>
                  <select
                    value={selectedObject?.fontFamily || 'Inter'}
                    onChange={(e) => onUpdateText({ fontFamily: e.target.value })}
                    className="w-full bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700 focus:outline-none focus:border-green-500"
                  >
                    {FONTS.map((font) => (
                      <option key={font.family} value={font.family}>
                        {font.family}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Font Size */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Font Size
                  </label>
                  <input
                    type="number"
                    value={selectedObject?.fontSize || 48}
                    onChange={(e) =>
                      onUpdateText({ fontSize: parseInt(e.target.value) })
                    }
                    className="w-full bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700 focus:outline-none focus:border-green-500"
                  />
                </div>

                {/* Font Style */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Font Style
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        onUpdateText({
                          fontWeight:
                            selectedObject?.fontWeight === 'bold' ? 'normal' : 'bold',
                        })
                      }
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-colors ${
                        selectedObject?.fontWeight === 'bold'
                          ? 'bg-green-600 text-white'
                          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                      }`}
                    >
                      <Bold size={16} />
                    </button>
                    <button
                      onClick={() =>
                        onUpdateText({
                          fontStyle:
                            selectedObject?.fontStyle === 'italic'
                              ? 'normal'
                              : 'italic',
                        })
                      }
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-colors ${
                        selectedObject?.fontStyle === 'italic'
                          ? 'bg-green-600 text-white'
                          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                      }`}
                    >
                      <Italic size={16} />
                    </button>
                    <button
                      onClick={() =>
                        onUpdateText({
                          underline: !selectedObject?.underline,
                        })
                      }
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-colors ${
                        selectedObject?.underline
                          ? 'bg-green-600 text-white'
                          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                      }`}
                    >
                      <Underline size={16} />
                    </button>
                  </div>
                </div>

                {/* Text Alignment */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Alignment
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onUpdateText({ textAlign: 'left' })}
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-colors ${
                        selectedObject?.textAlign === 'left'
                          ? 'bg-green-600 text-white'
                          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                      }`}
                    >
                      <AlignLeft size={16} />
                    </button>
                    <button
                      onClick={() => onUpdateText({ textAlign: 'center' })}
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-colors ${
                        selectedObject?.textAlign === 'center' ||
                        !selectedObject?.textAlign
                          ? 'bg-green-600 text-white'
                          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                      }`}
                    >
                      <AlignCenter size={16} />
                    </button>
                    <button
                      onClick={() => onUpdateText({ textAlign: 'right' })}
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-colors ${
                        selectedObject?.textAlign === 'right'
                          ? 'bg-green-600 text-white'
                          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
                      }`}
                    >
                      <AlignRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Line Height */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Line Height
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={selectedObject?.lineHeight || 1.2}
                    onChange={(e) =>
                      onUpdateText({ lineHeight: parseFloat(e.target.value) })
                    }
                    className="w-full bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700 focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'color' && (
              <div className="space-y-4">
                {/* Color Input */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Text Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={selectedObject?.fill || '#ffffff'}
                      onChange={(e) => onUpdateText({ fill: e.target.value })}
                      className="w-12 h-10 rounded-lg cursor-pointer bg-neutral-800 border border-neutral-700"
                    />
                    <input
                      type="text"
                      value={selectedObject?.fill || '#ffffff'}
                      onChange={(e) => onUpdateText({ fill: e.target.value })}
                      className="flex-1 bg-neutral-800 text-white text-sm rounded-lg px-3 py-2 border border-neutral-700 focus:outline-none focus:border-green-500"
                    />
                  </div>
                </div>

                {/* Color Palette */}
                <div>
                  <label className="text-xs text-neutral-400 mb-2 block">
                    Quick Colors
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {SOLID_COLORS.slice(0, 18).map((color) => (
                      <button
                        key={color}
                        onClick={() => onUpdateText({ fill: color })}
                        className={`aspect-square rounded-lg transition-transform hover:scale-110 ${
                          selectedObject?.fill === color
                            ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-neutral-900'
                            : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {!isTextSelected && (
        <div className="flex-1 flex items-center justify-center p-4">
          <p className="text-neutral-500 text-sm text-center">
            Select a text element to edit its properties
          </p>
        </div>
      )}
    </div>
  );
}
