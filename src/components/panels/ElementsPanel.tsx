'use client';

import { useState } from 'react';
import {
  Smartphone,
  Image,
  Shapes,
  Square,
  Circle,
  Triangle,
  Star,
  Heart,
  ArrowRight,
  ArrowUp,
  Hexagon,
  MessageCircle,
  Share,
  ThumbsUp,
  Users,
  Camera,
  Settings,
  Bell,
  Search,
  Home,
  Play,
  Music,
  ShoppingCart,
  CreditCard,
} from 'lucide-react';

type TabType = 'devices' | 'shapes' | 'icons';

const DEVICES = [
  { id: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', premium: false },
  { id: 'iphone-17', name: 'iPhone 17', premium: false },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', premium: false },
  { id: 'iphone-15', name: 'iPhone 15', premium: false },
  { id: 'iphone-3d', name: '3D iPhone', premium: false },
  { id: 'ipad-pro', name: 'iPad Pro', premium: false },
];

const SHAPES = [
  { id: 'rectangle', name: 'Rectangle', icon: Square },
  { id: 'rounded-rect', name: 'Rounded Rect', icon: Square },
  { id: 'circle', name: 'Circle', icon: Circle },
  { id: 'triangle', name: 'Triangle', icon: Triangle },
  { id: 'star', name: 'Star', icon: Star },
  { id: 'heart', name: 'Heart', icon: Heart },
  { id: 'hexagon', name: 'Hexagon', icon: Hexagon },
  { id: 'arrow-right', name: 'Arrow', icon: ArrowRight },
];

const ICON_CATEGORIES = [
  {
    name: 'General',
    icons: [
      { id: 'camera', icon: Camera },
      { id: 'settings', icon: Settings },
      { id: 'bell', icon: Bell },
      { id: 'search', icon: Search },
      { id: 'home', icon: Home },
    ],
  },
  {
    name: 'Social',
    icons: [
      { id: 'message', icon: MessageCircle },
      { id: 'share', icon: Share },
      { id: 'thumbsup', icon: ThumbsUp },
      { id: 'users', icon: Users },
    ],
  },
  {
    name: 'Media',
    icons: [
      { id: 'play', icon: Play },
      { id: 'music', icon: Music },
    ],
  },
  {
    name: 'Commerce',
    icons: [
      { id: 'cart', icon: ShoppingCart },
      { id: 'creditcard', icon: CreditCard },
    ],
  },
];

interface ElementsPanelProps {
  onAddDevice: (deviceId: string) => void;
  onAddShape: (shapeId: string) => void;
  onAddIcon: (iconId: string) => void;
}

export default function ElementsPanel({
  onAddDevice,
  onAddShape,
  onAddIcon,
}: ElementsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('devices');

  return (
    <div className="w-72 bg-neutral-900 border-r border-neutral-800 flex flex-col h-full">
      <div className="p-4 border-b border-neutral-800">
        <h2 className="text-white font-semibold mb-3">Elements</h2>
        <div className="flex gap-1 bg-neutral-800 p-1 rounded-lg">
          {(['devices', 'shapes', 'icons'] as TabType[]).map((tab) => (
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
        {activeTab === 'devices' && (
          <div className="grid grid-cols-2 gap-3">
            {DEVICES.map((device) => (
              <button
                key={device.id}
                onClick={() => onAddDevice(device.id)}
                className="aspect-square bg-neutral-800 hover:bg-neutral-700 rounded-lg p-3 flex flex-col items-center justify-center gap-2 transition-colors group"
              >
                <div className="w-8 h-14 bg-neutral-700 group-hover:bg-neutral-600 rounded-lg border-2 border-neutral-600 group-hover:border-neutral-500 transition-colors" />
                <span className="text-[10px] text-neutral-400 group-hover:text-white text-center transition-colors">
                  {device.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'shapes' && (
          <div className="grid grid-cols-3 gap-3">
            {SHAPES.map((shape) => {
              const Icon = shape.icon;
              return (
                <button
                  key={shape.id}
                  onClick={() => onAddShape(shape.id)}
                  className="aspect-square bg-neutral-800 hover:bg-neutral-700 rounded-lg p-3 flex flex-col items-center justify-center gap-2 transition-colors group"
                >
                  <Icon
                    size={24}
                    className="text-neutral-400 group-hover:text-white transition-colors"
                  />
                  <span className="text-[9px] text-neutral-500 group-hover:text-neutral-300 text-center transition-colors">
                    {shape.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'icons' && (
          <div className="space-y-4">
            {ICON_CATEGORIES.map((category) => (
              <div key={category.name}>
                <h3 className="text-xs font-medium text-neutral-400 mb-2">
                  {category.name}
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {category.icons.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => onAddIcon(item.id)}
                        className="aspect-square bg-neutral-800 hover:bg-neutral-700 rounded-lg p-2 flex items-center justify-center transition-colors group"
                      >
                        <Icon
                          size={20}
                          className="text-neutral-400 group-hover:text-white transition-colors"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
