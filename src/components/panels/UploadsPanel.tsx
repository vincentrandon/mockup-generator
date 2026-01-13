'use client';

import { useState, useRef } from 'react';
import { Upload, Trash2, Image } from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  url: string;
  type: 'screenshot' | 'asset';
}

interface UploadsPanelProps {
  onAddScreenshot: (imageUrl: string) => void;
  onAddImage: (imageUrl: string) => void;
}

export default function UploadsPanel({
  onAddScreenshot,
  onAddImage,
}: UploadsPanelProps) {
  const [uploads, setUploads] = useState<UploadedFile[]>([]);
  const [activeTab, setActiveTab] = useState<'screenshots' | 'assets'>('screenshots');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        const newUpload: UploadedFile = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: file.name,
          url,
          type: activeTab === 'screenshots' ? 'screenshot' : 'asset',
        };
        setUploads((prev) => [...prev, newUpload]);
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  const handleUseImage = (upload: UploadedFile) => {
    if (upload.type === 'screenshot') {
      onAddScreenshot(upload.url);
    } else {
      onAddImage(upload.url);
    }
  };

  const filteredUploads = uploads.filter(
    (u) => u.type === (activeTab === 'screenshots' ? 'screenshot' : 'asset')
  );

  return (
    <div className="w-72 bg-neutral-900 border-r border-neutral-800 flex flex-col h-full">
      <div className="p-4 border-b border-neutral-800">
        <h2 className="text-white font-semibold mb-3">Uploads</h2>
        <div className="flex gap-1 bg-neutral-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('screenshots')}
            className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'screenshots'
                ? 'bg-neutral-700 text-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Screenshots
          </button>
          <button
            onClick={() => setActiveTab('assets')}
            className={`flex-1 py-2 px-3 text-xs font-medium rounded-md transition-colors ${
              activeTab === 'assets'
                ? 'bg-neutral-700 text-white'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Assets
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* Upload Zone */}
        <div className="mb-4">
          <label className="block w-full py-6 border-2 border-dashed border-neutral-700 rounded-lg cursor-pointer hover:border-green-500 transition-colors">
            <div className="text-center">
              <Upload className="mx-auto text-neutral-500 mb-2" size={24} />
              <p className="text-neutral-400 text-sm">Upload {activeTab}</p>
              <p className="text-neutral-500 text-xs mt-1">
                {activeTab === 'screenshots'
                  ? '1320 x 2868px recommended'
                  : 'PNG, JPG, SVG'}
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Uploaded Files */}
        {filteredUploads.length > 0 ? (
          <div className="space-y-3">
            <p className="text-xs text-neutral-400">
              {filteredUploads.length} file{filteredUploads.length > 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {filteredUploads.map((upload) => (
                <div
                  key={upload.id}
                  className="group relative aspect-[9/16] bg-neutral-800 rounded-lg overflow-hidden"
                >
                  <img
                    src={upload.url}
                    alt={upload.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                    <button
                      onClick={() => handleUseImage(upload)}
                      className="px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white text-xs font-medium rounded-lg transition-colors"
                    >
                      Use
                    </button>
                    <button
                      onClick={() => handleDelete(upload.id)}
                      className="p-1.5 bg-red-600/80 hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Image className="mx-auto text-neutral-600 mb-2" size={32} />
            <p className="text-neutral-500 text-sm">
              No {activeTab} uploaded yet
            </p>
            <p className="text-neutral-600 text-xs mt-1">
              Upload your app screenshots to add them to device mockups
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
