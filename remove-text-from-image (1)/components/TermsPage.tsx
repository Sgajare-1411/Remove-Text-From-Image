import React from 'react';
import { FileText, ArrowLeft, Scale, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const TermsPage: React.FC = () => {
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
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Terms & Conditions</h1>
            </div>

            <div className="space-y-8 text-slate-600 dark:text-slate-300">
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-indigo-600" />
                  1. Acceptance of Terms
                </h2>
                <p className="leading-relaxed">
                  By accessing and using Remove Text From Image, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our service.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-indigo-600" />
                  2. User Responsibilities
                </h2>
                <p className="leading-relaxed mb-4">
                  You are solely responsible for the images you upload. You must ensure that:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You own the copyright or have explicit permission to edit the image.</li>
                  <li>The content does not violate any laws or infringe on third-party rights.</li>
                  <li>You do not use the tool to create deceptive or harmful content.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-indigo-600" />
                  3. Disclaimer of Warranties
                </h2>
                <p className="leading-relaxed">
                  The service is provided on an "as is" and "as available" basis. We make no warranties, expressed or implied, regarding the accuracy, reliability, or quality of the AI-generated results. Use of the tool is at your own risk.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Scale className="w-5 h-5 text-indigo-600" />
                  4. Limitation of Liability
                </h2>
                <p className="leading-relaxed">
                  In no event shall Remove Text From Image or its creators be liable for any indirect, incidental, special, or consequential damages arising out of your use of the service.
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default TermsPage;
