import React, { useState, useEffect, useMemo } from 'react';
import { useBrowser } from './hooks/useBrowser';
import TabBar from './components/TabBar';
import BrowserControls from './components/BrowserControls';
import WebView from './components/WebView';
import NewTabPage from './components/NewTabPage';
import { NEW_TAB_URL } from './constants';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const {
    tabs,
    activeTabIndex,
    searchEngine,
    setSearchEngine,
    addTab,
    closeTab,
    switchTab,
    navigate,
    goBack,
    goForward,
    reload,
    updateTabTitle,
  } = useBrowser();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const activeTab = useMemo(() => tabs[activeTabIndex], [tabs, activeTabIndex]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <header className="bg-gray-200 dark:bg-gray-900 shadow-md z-10">
        <TabBar
          tabs={tabs}
          activeTabIndex={activeTabIndex}
          onSelectTab={switchTab}
          onCloseTab={closeTab}
          onNewTab={addTab}
        />
        <BrowserControls
          activeTab={activeTab}
          onNavigate={navigate}
          onBack={goBack}
          onForward={goForward}
          onReload={reload}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          searchEngine={searchEngine}
          onSetSearchEngine={setSearchEngine}
        />
      </header>
      <main className="flex-1 bg-gray-300 dark:bg-gray-700">
        {tabs.map((tab, index) => (
          <div key={tab.id} className={index === activeTabIndex ? 'h-full' : 'hidden'}>
            {tab.url === NEW_TAB_URL ? (
              <NewTabPage onSearch={query => navigate(query)} />
            ) : (
              <WebView
                url={tab.url}
                onTitleChange={(title) => updateTabTitle(index, title)}
              />
            )}
          </div>
        ))}
        {tabs.length === 0 && (
           <div className="flex items-center justify-center h-full">
            <button
                onClick={() => addTab()}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                Open New Tab
            </button>
           </div>
        )}
      </main>
    </div>
  );
};

export default App;
