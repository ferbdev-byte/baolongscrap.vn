'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

/**
 * BlogSearchFilter Component
 * Advanced search and filter for blog posts
 */
export default function BlogSearchFilter({ blogs, onFilter }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [dateRange, setDateRange] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique tags
  const allTags = [...new Set(blogs.flatMap(blog => blog.tags))];

  // Apply filters
  const applyFilters = () => {
    let filtered = [...blogs];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        blog =>
          blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          blog.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Tags filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(blog => selectedTags.some(tag => blog.tags.includes(tag)));
    }

    // Date range filter
    if (dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();

      if (dateRange === 'week') {
        filterDate.setDate(now.getDate() - 7);
      } else if (dateRange === 'month') {
        filterDate.setMonth(now.getMonth() - 1);
      } else if (dateRange === 'year') {
        filterDate.setFullYear(now.getFullYear() - 1);
      }

      filtered = filtered.filter(blog => new Date(blog.publishedAt) >= filterDate);
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    onFilter(filtered);
  };

  // Apply filters when inputs change
  useState(() => {
    applyFilters();
  }, [searchTerm, selectedTags, dateRange, sortBy]);

  const toggleTag = tag => {
    setSelectedTags(prev => (prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTags([]);
    setDateRange('all');
    setSortBy('date');
  };

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Tìm kiếm bài viết..."
          value={searchTerm}
          onChange={e => {
            setSearchTerm(e.target.value);
            applyFilters();
          }}
          className="w-full pl-12 pr-12 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('');
              applyFilters();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter toggle button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Bộ lọc
          {(selectedTags.length > 0 || dateRange !== 'all') && (
            <span className="ml-1 px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
              {selectedTags.length + (dateRange !== 'all' ? 1 : 0)}
            </span>
          )}
        </button>

        {(searchTerm || selectedTags.length > 0 || dateRange !== 'all' || sortBy !== 'date') && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Xóa bộ lọc
          </button>
        )}
      </div>

      {/* Advanced filters */}
      {showFilters && (
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-6">
          {/* Tags filter */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Chủ đề
            </label>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    toggleTag(tag);
                    applyFilters();
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedTags.includes(tag)
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* Date range filter */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Thời gian đăng
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: 'Tất cả' },
                { value: 'week', label: '7 ngày qua' },
                { value: 'month', label: '30 ngày qua' },
                { value: 'year', label: '1 năm qua' },
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => {
                    setDateRange(value);
                    applyFilters();
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    dateRange === value
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort by */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Sắp xếp theo
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'date', label: 'Mới nhất' },
                { value: 'title', label: 'Theo tên' },
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => {
                    setSortBy(value);
                    applyFilters();
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    sortBy === value
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
