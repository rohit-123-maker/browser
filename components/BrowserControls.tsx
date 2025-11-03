import React, { useState, useEffect } from 'react';
import { TabData, SearchEngine } from '../types';
import { SEARCH_ENGINES } from '../constants';

interface BrowserControlsProps {
  activeTab: TabData | undefined;
  onNavigate: (url: string) => void;
  onBack: () => void;
  onForward: () => void;
  onReload: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  searchEngine: SearchEngine;
  onSetSearchEngine: (engine: SearchEngine) => void;
}

const BrowserControls: React.FC<BrowserControlsProps> = ({
  activeTab,
  onNavigate,
  onBack,
  onForward,
  onReload,
  isDarkMode,
  onToggleDarkMode,
  searchEngine,
  onSetSearchEngine,
}) => {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (activeTab) {
      setInputValue(activeTab.url);
    }
  }, [activeTab]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onNavigate(inputValue);
  };
  
  const handleSearchEngineChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedEngine = SEARCH_ENGINES.find(engine => engine.name === e.target.value);
    if (selectedEngine) {
      onSetSearchEngine(selectedEngine);
    }
  };

  const canGoBack = activeTab ? activeTab.historyIndex > 0 : false;
  const canGoForward = activeTab ? activeTab.historyIndex < activeTab.history.length - 1 : false;

  return (
    <div className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-700">
      <button onClick={onBack} disabled={!canGoBack} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Go back">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button onClick={onForward} disabled={!canGoForward} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Go forward">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <button onClick={onReload} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600" aria-label="Reload page">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0114.13-4.13M20 15a9 9 0 01-14.13 4.13" />
        </svg>
      </button>
      
      <form onSubmit={handleSubmit} className="flex-1 flex items-center relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full py-1.5 px-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search or enter address"
        />
      </form>

      <div className="relative">
        <select
          value={searchEngine.name}
          onChange={handleSearchEngineChange}
          className="py-1.5 pl-3 pr-8 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
        >
          {SEARCH_ENGINES.map(engine => (
            <option key={engine.name} value={engine.name}>{engine.name}</option>
          ))}
        </select>
         <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
      </div>
      
      <button onClick={onToggleDarkMode} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600" aria-label="Toggle dark mode">
        {isDarkMode ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default BrowserControls;
