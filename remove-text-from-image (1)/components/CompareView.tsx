import React, { useState } from 'react';
import { Download, AlertTriangle, ArrowLeft } from 'lucide-react';

interface CompareViewProps {
  originalImage: string;
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
  onReset: () => void;
}

const CompareView: React.FC<CompareViewProps> = ({ 
  originalImage, 
  generatedImage, 
  isLoading,
  error,
  onReset
}) => {
  const [activeTab, setActiveTab] = useState<'original' | 'result'>('result');

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `nano-edit-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Mobile Tab Switcher */}
      <div className="flex md:hidden bg-slate-100 dark:bg-slate-800 p-1 rounded-lg mb-4 self-center transition-colors">
        <button
          onClick={() => setActiveTab('original')}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'original' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
        >
          Original
        </button>
        <button
          onClick={() => setActiveTab('result')}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'result' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
        >
          Result
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[300px]">
        
        {/* Original Image Container */}
        <div className={`
          relative rounded-xl overflow-hidden flex items-center justify-center group transition-colors
          bg-slate-100 border border-slate-200 
          dark:bg-black/40 dark:border-slate-700/50
          ${activeTab === 'result' ? 'hidden md:flex' : 'flex'}
        `}>
          <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-900 dark:text-white z-10 shadow-sm">
            Original
          </div>
          <img 
            src={originalImage} 
            alt="Original" 
            className="max-w-full max-h-full object-contain"
          />
          <button 
            onClick={onReset}
            className="md:hidden absolute top-3 right-3 p-2 bg-white/80 dark:bg-black/60 backdrop-blur-sm hover:bg-white dark:hover:bg-black/80 rounded-full text-slate-800 dark:text-white transition-colors"
          >
             <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Result Image Container */}
        <div className={`
          relative rounded-xl overflow-hidden flex items-center justify-center transition-colors
          bg-slate-100 border border-slate-200 
          dark:bg-black/40 dark:border-slate-700/50
          ${activeTab === 'original' ? 'hidden md:flex' : 'flex'}
        `}>
           <div className="absolute top-3 left-3 bg-indigo-600/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white z-10 shadow-lg shadow-indigo-500/20">
            {isLoading ? 'Generating...' : generatedImage ? 'Result' : 'Preview Area'}
          </div>

          {isLoading ? (
             <div className="flex flex-col items-center gap-4 animate-pulse">
                <div className="w-16 h-16 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Gemini is thinking...</p>
             </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-3 p-6 text-center max-w-sm">
                <div className="p-3 bg-red-100 dark:bg-red-500/20 rounded-full text-red-500 dark:text-red-400">
                    <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-red-500 dark:text-red-400 font-semibold">Generation Failed</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{error}</p>
                <button onClick={onReset} className="mt-2 text-indigo-600 dark:text-indigo-400 text-sm hover:underline">Try again</button>
            </div>
          ) : generatedImage ? (
             <img 
             src={generatedImage} 
             alt="Generated" 
             className="max-w-full max-h-full object-contain"
           />
          ) : (
            <div className="text-slate-500 dark:text-slate-600 text-center px-4">
                <p>Your edited image will appear here.</p>
            </div>
          )}

          {generatedImage && !isLoading && (
            <button 
                onClick={handleDownload}
                className="absolute bottom-4 right-4 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-lg font-medium transition-all hover:scale-105"
            >
                <Download className="w-4 h-4" />
                Download
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompareView;