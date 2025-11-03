import { useState, useCallback } from 'react';
import { TabData, SearchEngine } from '../types';
import { 
    createNewTab, 
    NEW_TAB_URL,
    SEARCH_ENGINES,
    DEFAULT_SEARCH_ENGINE,
    SEARCH_ENGINE_STORAGE_KEY
} from '../constants';

const isValidUrl = (string: string): boolean => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

export const useBrowser = () => {
  const [tabs, setTabs] = useState<TabData[]>([createNewTab()]);
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
  const [searchEngine, _setSearchEngine] = useState<SearchEngine>(() => {
    try {
      const storedEngineName = localStorage.getItem(SEARCH_ENGINE_STORAGE_KEY);
      const storedEngine = SEARCH_ENGINES.find(engine => engine.name === storedEngineName);
      return storedEngine || DEFAULT_SEARCH_ENGINE;
    } catch (error) {
      console.error("Could not load search engine preference:", error);
      return DEFAULT_SEARCH_ENGINE;
    }
  });

  const setSearchEngine = useCallback((engine: SearchEngine) => {
    try {
      localStorage.setItem(SEARCH_ENGINE_STORAGE_KEY, engine.name);
      _setSearchEngine(engine);
    } catch (error) {
      console.error("Could not save search engine preference:", error);
    }
  }, []);


  const addTab = useCallback(() => {
    setTabs(prevTabs => {
      const newTabs = [...prevTabs, createNewTab()];
      setActiveTabIndex(newTabs.length - 1);
      return newTabs;
    });
  }, []);

  const closeTab = useCallback((index: number) => {
    setTabs(prevTabs => {
      const newTabs = prevTabs.filter((_, i) => i !== index);
      if (newTabs.length === 0) {
        setActiveTabIndex(-1); // No active tab
      } else if (activeTabIndex >= index) {
        setActiveTabIndex(Math.max(0, activeTabIndex - 1));
      }
      return newTabs;
    });
  }, [activeTabIndex]);

  const switchTab = useCallback((index: number) => {
    setActiveTabIndex(index);
  }, []);
  
  const updateTab = useCallback((index: number, updatedTabData: Partial<TabData>) => {
      setTabs(prevTabs => {
          const newTabs = [...prevTabs];
          if (newTabs[index]) {
              newTabs[index] = { ...newTabs[index], ...updatedTabData };
          }
          return newTabs;
      });
  }, []);

  const updateTabTitle = useCallback((index: number, title: string) => {
    setTabs(prevTabs => {
        const newTabs = [...prevTabs];
        if (newTabs[index] && newTabs[index].title !== title) {
            newTabs[index].title = title || 'Untitled';
        }
        return newTabs;
    });
  }, []);


  const navigate = useCallback((input: string) => {
    if (activeTabIndex < 0 || activeTabIndex >= tabs.length) return;
    
    let url = input;
    if (!isValidUrl(input) && !input.startsWith('about:')) {
      try {
        // Check if it looks like a hostname that's missing a protocol
        new URL(`https://${input}`);
        url = `https://${input}`;
      } catch {
        url = searchEngine.searchUrl.replace('{q}', encodeURIComponent(input));
      }
    }
    
    const currentTab = tabs[activeTabIndex];
    const newHistory = currentTab.history.slice(0, currentTab.historyIndex + 1);
    newHistory.push(url);
    
    updateTab(activeTabIndex, {
        url: url,
        history: newHistory,
        historyIndex: newHistory.length - 1,
        title: url === NEW_TAB_URL ? 'New Tab' : 'Loading...',
    });

  }, [activeTabIndex, tabs, updateTab, searchEngine]);

  const goBack = useCallback(() => {
    if (activeTabIndex < 0) return;
    const tab = tabs[activeTabIndex];
    if (tab && tab.historyIndex > 0) {
      const newHistoryIndex = tab.historyIndex - 1;
      updateTab(activeTabIndex, {
        url: tab.history[newHistoryIndex],
        historyIndex: newHistoryIndex,
      });
    }
  }, [activeTabIndex, tabs, updateTab]);

  const goForward = useCallback(() => {
    if (activeTabIndex < 0) return;
    const tab = tabs[activeTabIndex];
    if (tab && tab.historyIndex < tab.history.length - 1) {
      const newHistoryIndex = tab.historyIndex + 1;
      updateTab(activeTabIndex, {
        url: tab.history[newHistoryIndex],
        historyIndex: newHistoryIndex,
      });
    }
  }, [activeTabIndex, tabs, updateTab]);

  const reload = useCallback(() => {
    if (activeTabIndex < 0) return;
    const tab = tabs[activeTabIndex];
    if (tab) {
        // Create a new object to ensure React detects the change for the iframe
        updateTab(activeTabIndex, { url: tab.url + ' ' });
        setTimeout(() => updateTab(activeTabIndex, { url: tab.url }), 0);
    }
  }, [activeTabIndex, tabs, updateTab]);

  return {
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
  };
};