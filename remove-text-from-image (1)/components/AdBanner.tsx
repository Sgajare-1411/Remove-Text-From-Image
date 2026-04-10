import React, { useEffect, useRef, useState } from 'react';

interface AdBannerProps {
  slotId?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal';
  className?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ 
  slotId = "1234567890", // Default placeholder slot
  format = "auto",
  className = "" 
}) => {
  const adRef = useRef<HTMLModElement>(null);
  const [isAdLoaded, setIsAdLoaded] = useState(false);

  // REPLACE THIS WITH YOUR ACTUAL PUBLISHER ID
  const CLIENT_ID = "ca-pub-XXXXXXXXXXXXXXXX"; 
  
  // Check if IDs are still placeholders
  const isConfigured = CLIENT_ID !== "ca-pub-XXXXXXXXXXXXXXXX" && slotId !== "1234567890";

  useEffect(() => {
    // Prevent execution if not configured or if already loaded
    if (!isConfigured || isAdLoaded) return;

    try {
      // @ts-ignore
      const adsbygoogle = window.adsbygoogle || [];
      
      // Only push if the ref is available (component mounted) and has width
      if (adRef.current && adRef.current.offsetWidth > 0) {
          adsbygoogle.push({});
          setIsAdLoaded(true);
      }
    } catch (e) {
      console.error("AdSense failed to load", e);
    }
  }, [isConfigured, isAdLoaded, slotId]);

  if (!isConfigured) {
    return (
      <div className={`w-full max-w-4xl mx-auto my-6 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-dashed border-amber-300 dark:border-amber-700/50 flex flex-col items-center justify-center text-center ${className}`}>
        <span className="text-amber-600 dark:text-amber-500 font-semibold mb-1 text-sm">Ad Space ({format})</span>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
           Configure <code>CLIENT_ID</code> in <code>AdBanner.tsx</code> and pass a valid <code>slotId</code> to enable this ad unit.
        </p>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-4xl mx-auto my-6 flex flex-col items-center justify-center min-h-[100px] overflow-hidden ${className}`}>
      <span className="text-[10px] text-slate-300 dark:text-slate-600 uppercase tracking-widest mb-1">Advertisement</span>
      
      {/* The ins element requires explicit display block and width for the script to calculate size correctly */}
      <ins 
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%' }}
        data-ad-client={CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default AdBanner;