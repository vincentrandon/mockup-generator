// Constantes pour l'application

export const SOLID_COLORS = [
  '#ffffff', '#000000', '#f87171', '#fb923c', '#facc15', '#4ade80',
  '#22d3ee', '#60a5fa', '#a78bfa', '#f472b6',
  '#1f2937', '#374151', '#6b7280', '#9ca3af', '#d1d5db',
  '#7f1d1d', '#991b1b', '#b91c1c', '#dc2626', '#ef4444',
  '#fecaca', '#fca5a5', '#f87171', '#fb7185', '#f43f5e',
  '#14532d', '#166534', '#15803d', '#16a34a', '#22c55e',
  '#052e16', '#064e3b', '#065f46', '#047857', '#059669',
  '#0c4a6e', '#075985', '#0369a1', '#0284c7', '#0ea5e9',
  '#312e81', '#3730a3', '#4338ca', '#4f46e5', '#6366f1',
];

export const GRADIENT_PRESETS = [
  { id: 'sunset', colors: ['#f97316', '#ec4899'], direction: 135 },
  { id: 'ocean', colors: ['#06b6d4', '#3b82f6'], direction: 180 },
  { id: 'forest', colors: ['#22c55e', '#14b8a6'], direction: 90 },
  { id: 'purple', colors: ['#8b5cf6', '#d946ef'], direction: 135 },
  { id: 'fire', colors: ['#ef4444', '#f97316'], direction: 180 },
  { id: 'night', colors: ['#1e3a8a', '#312e81'], direction: 180 },
  { id: 'mint', colors: ['#a7f3d0', '#6ee7b7'], direction: 135 },
  { id: 'peach', colors: ['#fecaca', '#fed7aa'], direction: 90 },
  { id: 'sky', colors: ['#7dd3fc', '#93c5fd'], direction: 180 },
  { id: 'dark', colors: ['#18181b', '#27272a'], direction: 180 },
];

export const COLOR_PALETTES = [
  {
    id: 'modern',
    name: 'Modern',
    colors: ['#1a1a2e', '#16213e', '#0f3460', '#e94560', '#ffffff'],
  },
  {
    id: 'nature',
    name: 'Nature',
    colors: ['#2d6a4f', '#40916c', '#52b788', '#74c69d', '#95d5b2'],
  },
  {
    id: 'sunset',
    name: 'Sunset',
    colors: ['#ff6b6b', '#ff8e72', '#ffa07a', '#ffb347', '#ffd700'],
  },
  {
    id: 'ocean',
    name: 'Ocean',
    colors: ['#0077b6', '#0096c7', '#00b4d8', '#48cae4', '#90e0ef'],
  },
  {
    id: 'berry',
    name: 'Berry',
    colors: ['#7b2cbf', '#9d4edd', '#c77dff', '#e0aaff', '#f2e9e4'],
  },
  {
    id: 'earthy',
    name: 'Earthy',
    colors: ['#5c4033', '#8b5a2b', '#cd853f', '#deb887', '#f5deb3'],
  },
];

export const FONTS = [
  { family: 'Inter', weights: ['400', '500', '600', '700', '800'], category: 'Sans Serif' },
  { family: 'Playfair Display', weights: ['400', '500', '600', '700'], category: 'Serif' },
  { family: 'Poppins', weights: ['400', '500', '600', '700', '800'], category: 'Sans Serif' },
  { family: 'Montserrat', weights: ['400', '500', '600', '700', '800'], category: 'Sans Serif' },
  { family: 'Roboto', weights: ['400', '500', '700'], category: 'Sans Serif' },
  { family: 'Open Sans', weights: ['400', '500', '600', '700'], category: 'Sans Serif' },
  { family: 'Lora', weights: ['400', '500', '600', '700'], category: 'Serif' },
  { family: 'Merriweather', weights: ['400', '700'], category: 'Serif' },
  { family: 'Oswald', weights: ['400', '500', '600', '700'], category: 'Sans Serif' },
  { family: 'Raleway', weights: ['400', '500', '600', '700'], category: 'Sans Serif' },
  { family: 'Source Sans Pro', weights: ['400', '600', '700'], category: 'Sans Serif' },
  { family: 'Nunito', weights: ['400', '600', '700', '800'], category: 'Sans Serif' },
];

export const SHAPES = [
  { id: 'rectangle', name: 'Rectangle', icon: 'Square' },
  { id: 'rounded-rect', name: 'Rounded Rectangle', icon: 'RectangleHorizontal' },
  { id: 'circle', name: 'Circle', icon: 'Circle' },
  { id: 'triangle', name: 'Triangle', icon: 'Triangle' },
  { id: 'star', name: 'Star', icon: 'Star' },
  { id: 'heart', name: 'Heart', icon: 'Heart' },
  { id: 'arrow-right', name: 'Arrow Right', icon: 'ArrowRight' },
  { id: 'arrow-up', name: 'Arrow Up', icon: 'ArrowUp' },
];

export const DEVICES = [
  { id: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', premium: false },
  { id: 'iphone-17-air', name: 'iPhone 17 Air', premium: false },
  { id: 'iphone-17', name: 'iPhone 17', premium: false },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', premium: false },
  { id: 'iphone-15', name: 'iPhone 15', premium: false },
  { id: 'iphone-3d', name: '3D iPhone', premium: false },
  { id: 'ipad-pro', name: 'iPad Pro', premium: false },
  { id: 'android', name: 'Android Phone', premium: false },
];

export const DEVICE_COLORS = [
  { id: 'black', name: 'Black', value: '#1a1a1a' },
  { id: 'white', name: 'White', value: '#f5f5f5' },
  { id: 'gold', name: 'Gold', value: '#d4af37' },
  { id: 'silver', name: 'Silver', value: '#c0c0c0' },
  { id: 'blue', name: 'Blue', value: '#4169e1' },
  { id: 'purple', name: 'Purple', value: '#9370db' },
];

export const ICONS_CATEGORIES = [
  { id: 'general', name: 'General', icons: ['Camera', 'Heart', 'Star', 'Settings', 'User', 'Bell', 'Search', 'Home'] },
  { id: 'social', name: 'Social', icons: ['MessageCircle', 'Share', 'ThumbsUp', 'Users', 'Send', 'AtSign'] },
  { id: 'media', name: 'Media', icons: ['Play', 'Pause', 'Music', 'Video', 'Image', 'Mic'] },
  { id: 'commerce', name: 'Commerce', icons: ['ShoppingCart', 'CreditCard', 'DollarSign', 'Gift', 'Tag', 'Store'] },
];

export const BADGES = [
  { id: 'app-store', name: 'App Store', src: '/badges/app-store.svg' },
  { id: 'google-play', name: 'Google Play', src: '/badges/google-play.svg' },
  { id: 'rating-5', name: '5 Star Rating', src: '/badges/rating-5.svg' },
  { id: 'featured', name: 'Featured', src: '/badges/featured.svg' },
];
