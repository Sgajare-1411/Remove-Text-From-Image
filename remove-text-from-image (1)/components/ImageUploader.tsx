import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, AlertCircle, Wand2 } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string, mimeType: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError("Please upload a valid image file (JPEG, PNG, WEBP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setError("File size too large. Please upload an image under 10MB.");
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      // Extract base64 data and mime type
      // result format: "data:image/jpeg;base64,....."
      const [header, base64Data] = result.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || file.type;
      
      onImageSelect(base64Data, mimeType);
    };
    reader.readAsDataURL(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8">
      <div 
        className={`
          relative w-full max-w-xl h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300
          ${dragActive 
            ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10' 
            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleChange}
        />
        
        <div className="pointer-events-none flex flex-col items-center gap-4 p-6">
          <div className={`p-4 rounded-full transition-colors ${dragActive ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-500 dark:text-indigo-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <p className="text-lg font-medium text-slate-800 dark:text-slate-200">
              Drag and drop your image here
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
              Supports JPG, PNG, WEBP up to 10MB
            </p>
          </div>
        </div>
        
        <button 
          onClick={() => inputRef.current?.click()}
          className="absolute bottom-6 px-4 py-2 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 text-slate-100 dark:text-slate-200 text-sm font-medium rounded-lg transition-colors border border-slate-700 dark:border-slate-600"
        >
          Select from computer
        </button>
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg border border-red-200 dark:border-red-900/50">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700/50 flex flex-col items-center text-center shadow-sm transition-colors">
            <ImageIcon className="w-8 h-8 text-emerald-500 dark:text-emerald-400 mb-3" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Remove Text</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Instantly wipe text overlays while keeping the background clean.</p>
         </div>
         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700/50 flex flex-col items-center text-center shadow-sm transition-colors">
            <Wand2 className="w-8 h-8 text-purple-500 dark:text-purple-400 mb-3" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Creative Edits</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">"Add a hat", "Make it sunny", "Turn into a sketch".</p>
         </div>
         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700/50 flex flex-col items-center text-center shadow-sm transition-colors">
            <ImageIcon className="w-8 h-8 text-cyan-500 dark:text-cyan-400 mb-3" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Refine Objects</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Remove unwanted objects or people from the background.</p>
         </div>
      </div>
    </div>
  );
};

export default ImageUploader;