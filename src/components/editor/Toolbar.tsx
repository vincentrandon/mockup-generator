'use client';

import {
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  ZoomIn,
  ZoomOut,
  Download,
  Undo,
  Redo,
} from 'lucide-react';

interface ToolbarProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onBringForward: () => void;
  onSendBackward: () => void;
  onExport: () => void;
  hasSelection: boolean;
}

export default function Toolbar({
  zoom,
  onZoomChange,
  onDelete,
  onDuplicate,
  onBringForward,
  onSendBackward,
  onExport,
  hasSelection,
}: ToolbarProps) {
  return (
    <div className="h-12 bg-neutral-800 border-b border-neutral-700 flex items-center justify-between px-4">
      {/* Left - History */}
      <div className="flex items-center gap-1">
        <button className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white">
          <Undo size={18} />
        </button>
        <button className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white">
          <Redo size={18} />
        </button>
      </div>

      {/* Center - Object controls */}
      <div className="flex items-center gap-1">
        {hasSelection && (
          <>
            <button
              onClick={onDuplicate}
              className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white"
              title="Duplicate"
            >
              <Copy size={18} />
            </button>
            <button
              onClick={onDelete}
              className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-red-400"
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
            <div className="w-px h-6 bg-neutral-600 mx-2" />
            <button
              onClick={onBringForward}
              className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white"
              title="Bring Forward"
            >
              <ChevronUp size={18} />
            </button>
            <button
              onClick={onSendBackward}
              className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white"
              title="Send Backward"
            >
              <ChevronDown size={18} />
            </button>
          </>
        )}
      </div>

      {/* Right - Zoom & Export */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onZoomChange(Math.max(0.1, zoom - 0.1))}
          className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white"
        >
          <ZoomOut size={18} />
        </button>
        <span className="text-sm text-neutral-400 w-14 text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => onZoomChange(Math.min(2, zoom + 0.1))}
          className="p-2 hover:bg-neutral-700 rounded-lg transition-colors text-neutral-400 hover:text-white"
        >
          <ZoomIn size={18} />
        </button>
        <div className="w-px h-6 bg-neutral-600 mx-2" />
        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition-colors text-white font-medium text-sm"
        >
          <Download size={16} />
          Export
        </button>
      </div>
    </div>
  );
}
