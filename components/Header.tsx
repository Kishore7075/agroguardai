
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-emerald-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-emerald-900 tracking-tight">AgroGuard <span className="text-emerald-500">AI</span></span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-emerald-600 transition-colors">Analyzer</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Guidelines</a>
          <a href="#" className="hover:text-emerald-600 transition-colors">Expert Help</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald-100 transition-colors">
            Support
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
