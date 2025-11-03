
import React from 'react';
import { TabData } from '../types';

interface TabProps {
  tab: TabData;
  isActive: boolean;
  onSelect: () => void;
  onClose: () => void;
}

const Tab: React.FC<TabProps> = ({ tab, isActive, onSelect, onClose }) => {
  const activeClasses = 'bg-gray-100 dark:bg-gray-800 border-b-transparent';
  const inactiveClasses = 'bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600';
  
  return (
    <div
      onClick={onSelect}
      className={`flex items-center justify-between p-2 pl-4 cursor-pointer min-w-[150px] max-w-[250px] border-r border-gray-400 dark:border-gray-600 ${isActive ? activeClasses : inactiveClasses}`}
      style={{ borderTopLeftRadius: '8px', borderTopRightRadius: '8px' }}
    >
      <span className="truncate text-sm pr-2">{tab.title}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="p-1 rounded-full hover:bg-red-500 hover:text-white flex-shrink-0"
        aria-label="Close tab"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};


interface TabBarProps {
  tabs: TabData[];
  activeTabIndex: number;
  onSelectTab: (index: number) => void;
  onCloseTab: (index: number) => void;
  onNewTab: () => void;
}

const TabBar: React.FC<TabBarProps> = ({ tabs, activeTabIndex, onSelectTab, onCloseTab, onNewTab }) => {
  return (
    <div className="flex items-end pt-2 px-2 overflow-x-auto">
      {tabs.map((tab, index) => (
        <Tab
          key={tab.id}
          tab={tab}
          isActive={index === activeTabIndex}
          onSelect={() => onSelectTab(index)}
          onClose={() => onCloseTab(index)}
        />
      ))}
      <button
        onClick={onNewTab}
        className="p-2 ml-1 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 rounded-t-lg"
        aria-label="New tab"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
};

export default TabBar;
   