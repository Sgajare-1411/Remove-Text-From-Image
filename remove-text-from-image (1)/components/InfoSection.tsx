import React from 'react';

const InfoSection: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="prose dark:prose-invert prose-slate max-w-none">
        <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">
          The Best Free Tool to Remove Text from Images
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
          Remove Text From Image is a next-generation online photo editor powered by <strong>Google's Gemini 2.5 Flash Image</strong> technology. 
          Whether you need to <strong>remove text from image</strong>, erase distracting watermarks, clean up date stamps, 
          or delete unwanted objects, our AI handles it instantly. Unlike complex software like Photoshop, this tool is 
          automated, fast, and completely free.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-indigo-600 dark:text-indigo-400">Why Choose Remove Text From Image?</h3>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400 text-sm">
              <li><strong>Instant Text Removal:</strong> Wipe overlays, subtitles, and captions automatically.</li>
              <li><strong>Watermark Remover:</strong> Clean up stock photos or personal images seamlessly.</li>
              <li><strong>Object Eraser:</strong> Remove tourists, trash cans, or photobombers from your perfect shot.</li>
              <li><strong>High Quality:</strong> Preserves original resolution without blurriness.</li>
              <li><strong>100% Free & Secure:</strong> No signup required, and your images are processed securely.</li>
            </ul>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-indigo-600 dark:text-indigo-400">Quick Guide</h3>
            <ol className="list-decimal pl-5 space-y-2 text-slate-600 dark:text-slate-400 text-sm">
              <li>Upload any image (JPG, PNG, or WEBP).</li>
              <li>Select the <strong>"Remove Text"</strong> preset or describe what you want to change (e.g., "Remove the red sign").</li>
              <li>Hit <strong>Generate</strong> and let Gemini AI edit your photo in seconds.</li>
              <li>Download your clean image instantly.</li>
            </ol>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-200">Frequently Asked Questions</h3>
            <p className="text-sm text-slate-500 dark:text-slate-500 italic max-w-2xl mx-auto">
              This tool uses advanced artificial intelligence to interpret and rebuild parts of your image. 
              While it excels at removing text and objects from most backgrounds, extremely complex scenes may vary in results.
              Remove Text From Image is designed for creative and personal use.
            </p>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;