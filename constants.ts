import { TabData, SearchEngine } from './types';

export const NEW_TAB_URL = 'about:newtab';

export const createNewTab = (): TabData => ({
  id: `tab-${Date.now()}-${Math.random()}`,
  url: NEW_TAB_URL,
  title: 'New Tab',
  history: [NEW_TAB_URL],
  historyIndex: 0,
});

export const SEARCH_ENGINE_STORAGE_KEY = 'my-browser-search-engine';

export const SEARCH_ENGINES: SearchEngine[] = [
    { name: 'Google', searchUrl: 'https://www.google.com/search?q={q}' },
    { name: 'DuckDuckGo', searchUrl: 'https://duckduckgo.com/?q={q}' },
    { name: 'Bing', searchUrl: 'https://www.bing.com/search?q={q}' },
];

export const DEFAULT_SEARCH_ENGINE: SearchEngine = SEARCH_ENGINES[0];
