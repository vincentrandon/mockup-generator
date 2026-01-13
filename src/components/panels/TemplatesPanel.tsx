'use client';

import { useState } from 'react';

interface Template {
  id: string;
  name: string;
  category: string;
  background: {
    type: 'solid' | 'gradient';
    value?: string;
    gradientColors?: string[];
  };
  preview: {
    bgColor: string;
    textColor: string;
    accentColor: string;
  };
}

const TEMPLATES: Template[] = [
  {
    id: 'health-green',
    name: 'Health & Wellness',
    category: 'Health',
    background: { type: 'gradient', gradientColors: ['#065f46', '#10b981'] },
    preview: { bgColor: '#065f46', textColor: '#ffffff', accentColor: '#10b981' },
  },
  {
    id: 'finance-dark',
    name: 'Finance Dark',
    category: 'Finance',
    background: { type: 'gradient', gradientColors: ['#0f172a', '#1e3a5f'] },
    preview: { bgColor: '#0f172a', textColor: '#ffffff', accentColor: '#22c55e' },
  },
  {
    id: 'shopping-lime',
    name: 'Shopping',
    category: 'E-commerce',
    background: { type: 'gradient', gradientColors: ['#ecfccb', '#d9f99d'] },
    preview: { bgColor: '#ecfccb', textColor: '#1a1a1a', accentColor: '#84cc16' },
  },
  {
    id: 'social-purple',
    name: 'Social Network',
    category: 'Social',
    background: { type: 'gradient', gradientColors: ['#7c3aed', '#a855f7'] },
    preview: { bgColor: '#7c3aed', textColor: '#ffffff', accentColor: '#e879f9' },
  },
  {
    id: 'travel-orange',
    name: 'Travel',
    category: 'Travel',
    background: { type: 'gradient', gradientColors: ['#ea580c', '#f97316'] },
    preview: { bgColor: '#ea580c', textColor: '#ffffff', accentColor: '#fbbf24' },
  },
  {
    id: 'fitness-yellow',
    name: 'Fitness',
    category: 'Health',
    background: { type: 'gradient', gradientColors: ['#facc15', '#fef08a'] },
    preview: { bgColor: '#facc15', textColor: '#1a1a1a', accentColor: '#eab308' },
  },
  {
    id: 'news-black',
    name: 'News & Media',
    category: 'News',
    background: { type: 'solid', value: '#0a0a0a' },
    preview: { bgColor: '#0a0a0a', textColor: '#ffffff', accentColor: '#f43f5e' },
  },
  {
    id: 'beauty-pink',
    name: 'Beauty',
    category: 'Beauty',
    background: { type: 'gradient', gradientColors: ['#fdf2f8', '#fbcfe8'] },
    preview: { bgColor: '#fdf2f8', textColor: '#831843', accentColor: '#ec4899' },
  },
  {
    id: 'crypto-blue',
    name: 'Crypto & Fintech',
    category: 'Finance',
    background: { type: 'gradient', gradientColors: ['#1e3a8a', '#3b82f6'] },
    preview: { bgColor: '#1e3a8a', textColor: '#ffffff', accentColor: '#60a5fa' },
  },
  {
    id: 'food-red',
    name: 'Food & Recipes',
    category: 'Food',
    background: { type: 'gradient', gradientColors: ['#dc2626', '#f87171'] },
    preview: { bgColor: '#dc2626', textColor: '#ffffff', accentColor: '#fca5a5' },
  },
  {
    id: 'music-gradient',
    name: 'Music & Audio',
    category: 'Entertainment',
    background: { type: 'gradient', gradientColors: ['#4c1d95', '#7c3aed'] },
    preview: { bgColor: '#4c1d95', textColor: '#ffffff', accentColor: '#c4b5fd' },
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    category: 'Minimal',
    background: { type: 'solid', value: '#ffffff' },
    preview: { bgColor: '#ffffff', textColor: '#0a0a0a', accentColor: '#6366f1' },
  },
];

interface TemplatesPanelProps {
  onSelectTemplate: (template: Template) => void;
}

export default function TemplatesPanel({ onSelectTemplate }: TemplatesPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];
  const filteredTemplates =
    selectedCategory === 'All'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <div className="w-72 bg-neutral-900 border-r border-neutral-800 flex flex-col h-full">
      <div className="p-4 border-b border-neutral-800">
        <h2 className="text-white font-semibold mb-3">Templates</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                selectedCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className="group relative aspect-[9/16] rounded-lg overflow-hidden border-2 border-transparent hover:border-green-500 transition-all"
              style={{ backgroundColor: template.preview.bgColor }}
            >
              {/* Mini preview */}
              <div className="absolute inset-2 flex flex-col items-center justify-center gap-2">
                <div
                  className="w-8 h-16 rounded-lg border-2"
                  style={{ borderColor: template.preview.textColor + '40' }}
                />
                <div
                  className="text-[8px] font-bold text-center px-1"
                  style={{ color: template.preview.textColor }}
                >
                  {template.name}
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-medium">Use Template</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
