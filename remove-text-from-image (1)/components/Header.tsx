import React from 'react';
import { Eraser, ImagePlus, Sun, Moon, Menu } from 'lucide-react';
import { ModalType } from '../types';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
  onOpenModal: (type: ModalType) => void;
}

const Header: React.FC<HeaderProps> = ({ isDark, toggleTheme, onOpenModal }) => {
  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 sticky top-0 z-50 shadow-lg transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Eraser className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400">
              Remove Text From Image
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Instant text removal & creative editing</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center space-x-6 mx-8">
          <button onClick={() => onOpenModal(ModalType.ABOUT)} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</button>
          <button onClick={() => onOpenModal(ModalType.CONTACT)} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</button>
          <button onClick={() => onOpenModal(ModalType.PRIVACY)} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</button>
          <button onClick={() => onOpenModal(ModalType.TERMS)} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms & Conditions</button>
        </nav>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <a 
            href="https://ai.google.dev" 
            target="_blank" 
            rel="noreferrer"
            className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-white transition-colors flex items-center gap-2 hidden sm:flex"
          >
            <ImagePlus className="w-4 h-4" />
            <span>New Project</span>
          </a>

          {/* Mobile Menu Button (Simplified for now) */}
          <div className="lg:hidden group relative">
            <button className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60]">
              <button onClick={() => onOpenModal(ModalType.ABOUT)} className="w-full text-left px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">About</button>
              <button onClick={() => onOpenModal(ModalType.CONTACT)} className="w-full text-left px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Contact</button>
              <button onClick={() => onOpenModal(ModalType.PRIVACY)} className="w-full text-left px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Privacy Policy</button>
              <button onClick={() => onOpenModal(ModalType.TERMS)} className="w-full text-left px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">Terms & Conditions</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;