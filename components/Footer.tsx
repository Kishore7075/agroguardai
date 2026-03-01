
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">AgroGuard AI</span>
            </div>
            <p className="text-sm max-w-xs">
              Empowering farmers with artificial intelligence to ensure food security and healthy crops worldwide.
            </p>
          </div>
          <div className="md:text-right">
            <h4 className="text-white font-bold mb-4">Contact Developer</h4>
            <p className="text-sm mb-1">Have questions or feedback?</p>
            <a href="mailto:farmerhelp@gmail.com" className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
              farmerhelp@gmail.com
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} AgroGuard AI. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">API Docs</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
