export interface TabData {
  id: string;
  url: string;
  title: string;
  history: string[];
  historyIndex: number;
}

export interface SearchEngine {
  name: string;
  searchUrl: string; // e.g., 'https://www.google.com/search?q={q}'
}
