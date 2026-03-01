
import React, { useState, useEffect } from 'react';

const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    "Uploading crop image...",
    "Scanning leaf patterns...",
    "Identifying plant species...",
    "Analyzing for pests and disease...",
    "Generating expert recommendations...",
    "Almost there..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-20 text-center">
      <div className="relative mb-8">
        {/* Animated Green Circle */}
        <div className="w-24 h-24 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
        {/* Plant Icon In Middle */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-10 h-10 text-emerald-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
          </svg>
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">Analyzing Crop</h3>
      <p className="text-emerald-600 font-medium h-6">{messages[messageIndex]}</p>
      <p className="text-slate-400 text-sm mt-8 italic">This might take a few seconds...</p>
    </div>
  );
};

export default Loader;
