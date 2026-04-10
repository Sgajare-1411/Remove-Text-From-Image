import React from 'react';
import { Shield, ArrowLeft, Lock, EyeOff, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <main className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Editor
          </Link>

          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-indigo-600 p-3 rounded-2xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
            </div>

            <div className="space-y-8 text-slate-600 dark:text-slate-300">
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-indigo-600" />
                  1. Information We Collect
                </h2>
                <p className="leading-relaxed">
                  We do not collect or store any personal information or images uploaded to our service. All image processing is performed in real-time via the Google Gemini API. Once the processing is complete and you have downloaded your image or closed the session, the data is permanently discarded.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <EyeOff className="w-5 h-5 text-indigo-600" />
                  2. Image Processing
                </h2>
                <p className="leading-relaxed">
                  Your images are sent securely to Google's Gemini API for the sole purpose of performing the edits you request. We do not use your images for training AI models or for any other purpose beyond the immediate editing task.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  3. Cookies and Tracking
                </h2>
                <p className="leading-relaxed">
                  We use local storage only to remember your theme preference (Dark/Light mode). We do not use tracking cookies for behavioral advertising. However, third-party services like Google AdSense may use cookies to serve ads based on your prior visits to this or other websites.
                </p>
              </section>

              <section className="p-6 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-600">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Contact Us</h3>
                <p className="text-sm">
                  If you have any questions about this Privacy Policy, please contact us at rahulvharkate1@gmail.com.
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default PrivacyPage;
