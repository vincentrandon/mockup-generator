'use client';

import {
  LayoutGrid,
  Sparkles,
  Type,
  Palette,
  Upload,
  Smartphone,
} from 'lucide-react';

export type PanelType = 'templates' | 'elements' | 'text' | 'background' | 'uploads';

interface SidebarNavProps {
  activePanel: PanelType;
  onPanelChange: (panel: PanelType) => void;
}

const navItems = [
  { id: 'templates' as PanelType, icon: LayoutGrid, label: 'Templates' },
  { id: 'elements' as PanelType, icon: Sparkles, label: 'Elements' },
  { id: 'text' as PanelType, icon: Type, label: 'Text' },
  { id: 'background' as PanelType, icon: Palette, label: 'Background' },
  { id: 'uploads' as PanelType, icon: Upload, label: 'Uploads' },
];

export default function SidebarNav({ activePanel, onPanelChange }: SidebarNavProps) {
  return (
    <div className="w-16 bg-neutral-900 border-r border-neutral-800 flex flex-col items-center py-4 gap-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activePanel === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onPanelChange(item.id)}
            className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive
                ? 'bg-neutral-700 text-white'
                : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
            }`}
          >
            <Icon size={20} />
            <span className="text-[9px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
