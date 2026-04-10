import React from 'react';
import { Send, Eraser, Palette, Ghost } from 'lucide-react';
import { PresetPrompt } from '../types';

interface PromptInputProps {
  prompt: string;
  setPrompt: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PRESETS: PresetPrompt[] = [
  {
    label: "Remove Text",
    prompt: "Remove all text from this image, filling in the background seamlessly.",
    icon: <Eraser className="w-4 h-4" />,
    highlight: true
  },
  {
    label: "Retro Filter",
    prompt: "Apply a vintage 1980s retro aesthetic filter with grain and warm colors.",
    icon: <Palette className="w-4 h-4" />
  },
  {
    label: "Remove Background People",
    prompt: "Remove any people in the background of the image, leaving only the main subject.",
    icon: <Ghost className="w-4 h-4" />
  },
];

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            onClick={() => setPrompt(preset.prompt)}
            disabled={isLoading}
            className={`
              flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full border transition-colors disabled:opacity-50
              ${preset.highlight 
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100 dark:bg-indigo-600/20 dark:text-indigo-300 dark:border-indigo-500/50 dark:hover:bg-indigo-600/30' 
                : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 dark:border-slate-700'}
            `}
          >
            {preset.icon}
            {preset.label}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="relative w-full">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe how to edit the image (e.g., 'Remove the text', 'Add fireworks in the sky')..."
          className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 border border-slate-200 rounded-xl py-4 pl-4 pr-14 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none h-32 md:h-16 shadow-inner transition-all dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:border-slate-700"
          disabled={isLoading}
        />
        <button
          onClick={onSubmit}
          disabled={!prompt.trim() || isLoading}
          className={`
            absolute right-3 bottom-3 md:top-3 md:bottom-auto p-2 rounded-lg flex items-center justify-center transition-all
            ${!prompt.trim() || isLoading 
              ? 'bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-500 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/25'}
          `}
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </button>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-500 pl-1">
        Tip: You can use the buttons above or type your own custom instruction.
      </p>
    </div>
  );
};

export default PromptInput;