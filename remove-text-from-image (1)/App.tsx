import React, { useState, useCallback, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import CompareView from './components/CompareView';
import AdBanner from './components/AdBanner';
import InfoSection from './components/InfoSection';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import PrivacyPage from './components/PrivacyPage';
import TermsPage from './components/TermsPage';
import { editImageWithGemini } from './services/geminiService';
import { EditorStatus, ModalType } from './types';
import { RefreshCw, Trash2 } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<EditorStatus>(EditorStatus.IDLE);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [originalMimeType, setOriginalMimeType] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<string>("1:1");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const navigate = useNavigate();

  // Initialize theme based on preference or default
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleNavigate = (type: ModalType) => {
    switch (type) {
      case ModalType.ABOUT: navigate('/about'); break;
      case ModalType.CONTACT: navigate('/contact'); break;
      case ModalType.PRIVACY: navigate('/privacy'); break;
      case ModalType.TERMS: navigate('/terms'); break;
    }
  };

  const handleImageSelect = useCallback((base64: string, mimeType: string) => {
    const dataUrl = `data:${mimeType};base64,${base64}`;
    setOriginalImage(dataUrl);
    setOriginalMimeType(mimeType);
    setGeneratedImage(null);
    setStatus(EditorStatus.IDLE);
    setErrorMsg(null);

    // Detect aspect ratio
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      if (ratio > 1.5) setAspectRatio("16:9");
      else if (ratio > 1.1) setAspectRatio("4:3");
      else if (ratio < 0.6) setAspectRatio("9:16");
      else if (ratio < 0.9) setAspectRatio("3:4");
      else setAspectRatio("1:1");
    };
    img.src = dataUrl;
  }, []);

  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setPrompt('');
    setStatus(EditorStatus.IDLE);
    setErrorMsg(null);
  };

  const handleGenerate = async () => {
    if (!originalImage || !prompt.trim() || status === EditorStatus.LOADING) return;

    setStatus(EditorStatus.LOADING);
    setErrorMsg(null);
    setGeneratedImage(null);

    try {
      // Extract raw base64 data (remove dataURL header)
      const base64Data = originalImage.split(',')[1];
      
      const result = await editImageWithGemini(
        base64Data,
        originalMimeType,
        prompt,
        aspectRatio
      );

      setGeneratedImage(`data:${result.mimeType};base64,${result.data}`);
      setStatus(EditorStatus.SUCCESS);
    } catch (err: any) {
      setStatus(EditorStatus.ERROR);
      setErrorMsg(err.message || "Something went wrong during generation.");
    }
  };

  return (
    <Routes>
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/" element={
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
          <Header isDark={isDark} toggleTheme={toggleTheme} onOpenModal={handleNavigate} />

          <main className="flex-1 flex flex-col p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full gap-6">
            
            {/* Top Ad Unit - High Visibility */}
            <AdBanner slotId="TOP_SLOT_ID_PLACEHOLDER" format="horizontal" />

            {/* State: No Image Selected */}
            {!originalImage && (
              <div className="flex-1 flex flex-col items-center justify-center w-full">
                <ImageUploader onImageSelect={handleImageSelect} />
                
                {/* Middle Content Ad Unit (only visible when no image selected) */}
                <AdBanner slotId="MIDDLE_SLOT_ID_PLACEHOLDER" format="auto" className="my-12" />
                
                <InfoSection />
              </div>
            )}

            {/* State: Image Selected (Editor Mode) */}
            {originalImage && (
              <div className="flex flex-col h-full gap-6">
                
                {/* Toolbar */}
                <div className="flex items-center justify-between">
                    <button 
                      onClick={handleReset}
                      className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors text-sm px-3 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800"
                    >
                      <Trash2 className="w-4 h-4" />
                      Clear Image
                    </button>
                    <div className="hidden md:block text-slate-500 dark:text-slate-500 text-sm">
                       Gemini 2.5 Flash Image
                    </div>
                </div>

                {/* Main Editor Area */}
                <div className="flex-1 min-h-[400px] bg-white dark:bg-slate-800/50 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-700/50 shadow-xl flex flex-col gap-6 transition-colors duration-300">
                  
                  <CompareView 
                    originalImage={originalImage}
                    generatedImage={generatedImage}
                    isLoading={status === EditorStatus.LOADING}
                    error={errorMsg}
                    onReset={() => {
                        setGeneratedImage(null);
                        setErrorMsg(null);
                        setStatus(EditorStatus.IDLE);
                    }}
                  />

                  {/* Controls */}
                  <div className="border-t border-slate-200 dark:border-slate-700/50 pt-6">
                    <PromptInput 
                      prompt={prompt}
                      setPrompt={setPrompt}
                      onSubmit={handleGenerate}
                      isLoading={status === EditorStatus.LOADING}
                    />
                  </div>

                </div>
                
                {/* Bottom Ad Unit - Capture users after they finish editing */}
                <AdBanner slotId="BOTTOM_SLOT_ID_PLACEHOLDER" format="auto" />
                
                {/* Content for SEO when editor is active */}
                <InfoSection />
              </div>
            )}
          </main>

          {/* Footer */}
          <footer className="p-6 text-center text-slate-500 dark:text-slate-600 text-xs bg-slate-100 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 mt-auto">
            <p>&copy; {new Date().getFullYear()} Remove Text From Image. Built with Google Gemini API.</p>
            <div className="mt-2 flex items-center justify-center gap-4 text-slate-400">
              <button onClick={() => handleNavigate(ModalType.PRIVACY)} className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Privacy Policy</button>
              <span>|</span>
              <button onClick={() => handleNavigate(ModalType.TERMS)} className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Terms & Conditions</button>
              <span>|</span>
              <button onClick={() => handleNavigate(ModalType.CONTACT)} className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Contact</button>
              <span>|</span>
              <button onClick={() => handleNavigate(ModalType.ABOUT)} className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">About</button>
            </div>
          </footer>
        </div>
      } />
    </Routes>
  );
};

export default App;