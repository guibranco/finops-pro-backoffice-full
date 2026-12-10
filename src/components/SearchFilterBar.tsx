import React from 'react';
import { Search, Filter, Calendar } from 'lucide-react';

interface SearchFilterBarProps {
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  tabs?: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  showDateRange?: boolean;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchPlaceholder = "Search...",
  searchValue,
  onSearchChange,
  tabs,
  activeTab,
  onTabChange,
  showDateRange = false
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-border-main shadow-sm">
      <div className="flex-1 w-full relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input 
          type="text" 
          placeholder={searchPlaceholder}
          className="w-full bg-bg-main border border-border-main rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none transition-all"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-4 w-full md:w-auto">
        {tabs && onTabChange && (
          <div className="flex bg-bg-main p-1 rounded-lg border border-border-main">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => onTabChange(tab)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab 
                    ? 'bg-white text-primary-purple shadow-sm' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {showDateRange && (
          <div className="flex items-center gap-2 px-3 py-2 bg-bg-main border border-border-main rounded-lg text-text-secondary cursor-pointer hover:bg-white transition-all">
            <Calendar className="w-4 h-4" />
            <span className="text-xs font-medium">Date Range</span>
          </div>
        )}

        <button className="p-2 text-text-secondary hover:text-primary-purple transition-colors">
          <Filter className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
