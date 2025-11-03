
import React, { useState } from 'react';

interface NewTabPageProps {
  onSearch: (query: string) => void;
}

const NewTabPage: React.FC<NewTabPageProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-100 dark:bg-gray-800 p-4">
      <h1 className="text-5xl font-bold text-gray-800 dark:text-gray-200 mb-8">
        My Browser
      </h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search or enter address"
            className="w-full px-5 py-3 text-lg bg-white dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            autoFocus
          />
          <button type="submit" className="absolute right-0 top-0 mt-3 mr-4">
            <svg className="h-6 w-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </form>
      <div className="mt-12 text-center text-gray-500 dark:text-gray-400">
        <p>Welcome to your new PWA browser.</p>
        <p>Fast, secure, and built for the modern web.</p>
      </div>
    </div>
  );
};

export default NewTabPage;
   