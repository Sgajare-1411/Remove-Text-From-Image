import React from 'react';
import { Info, ArrowLeft, ShieldCheck, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const AboutPage: React.FC = () => {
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
                <Info className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">About Us</h1>
            </div>

            <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong>Remove Text From Image</strong> is a cutting-edge web application dedicated to simplifying the process of cleaning up digital imagery. 
                Our mission is to provide professional-grade image editing tools to everyone, regardless of their technical expertise.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 my-12">
                <div className="p-6 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-600">
                  <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-4" />
                  <h3 className="font-bold mb-2">Powered by Gemini</h3>
                  <p className="text-sm">Utilizing Google's latest Gemini 2.5 Flash model for intelligent object recognition and background synthesis.</p>
                </div>
                <div className="p-6 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-600">
                  <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-4" />
                  <h3 className="font-bold mb-2">Privacy First</h3>
                  <p className="text-sm">We process images in real-time. Your data is never stored on our servers, ensuring total confidentiality.</p>
                </div>
              </div>

              <p>
                Whether you need to remove distracting text from a social media post, erase watermarks from personal photos, 
                or creatively edit an image by adding or removing objects, our AI-driven platform handles the complexity for you.
              </p>

              <p>
                We believe in the power of Generative AI to transform creative workflows. By combining a simple, intuitive interface 
                with powerful backend processing, we've created a tool that delivers high-quality results in seconds.
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AboutPage;
