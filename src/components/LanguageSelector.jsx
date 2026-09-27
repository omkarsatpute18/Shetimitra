import React from 'react';
import { useApp } from '../context/AppContext';

export const LanguageSelector = ({ compact = false }) => {
  const { language, setLanguage } = useApp();

  return (
    <div className="inline-flex items-center p-0.5 bg-gray-100/90 rounded-xl border border-gray-200/80 shadow-2xs select-none">
      <button
        onClick={() => setLanguage('en')}
        className={`px-2 sm:px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
          language === 'en'
            ? 'bg-emerald-600 text-white shadow-xs'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        title="Switch to English"
        lang="en"
      >
        English
      </button>
      <button
        onClick={() => setLanguage('mr')}
        className={`px-2 sm:px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
          language === 'mr'
            ? 'bg-emerald-600 text-white shadow-xs'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        title="मराठी भाषेत बदला"
        lang="mr"
      >
        मराठी
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={`px-2 sm:px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
          language === 'hi'
            ? 'bg-emerald-600 text-white shadow-xs'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        title="हिन्दी भाषा में बदलें"
        lang="hi"
      >
        हिन्दी
      </button>
    </div>
  );
};
