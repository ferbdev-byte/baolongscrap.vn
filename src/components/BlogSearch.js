'use client';
import { useState, useEffect, useRef } from 'react';
import LoadingSpinner from '@/src/components/Loading/LoadingSpinner';
import { supabase } from '@/src/lib/supabase';

export default function BlogSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [allBlogs, setAllBlogs] = useState([]);
  const searchRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    // Fetch all blogs for searching when component mounts
    const fetchBlogs = async () => {
      try {
        const { data, error } = await supabase
          .from('blogs')
          .select('title, slug, description, tags')
          .eq('is_published', true);
        if (!error && data) {
          setAllBlogs(
            data.map(b => ({
              ...b,
              _id: b.slug,
              url: `/blogs/${b.slug}`,
            }))
          );
        }
      } catch (err) {
        console.error('Error fetching blogs for search:', err);
      }
    };
    fetchBlogs();
  }, []);

  // Search function with debounce and loading state
  const performSearch = searchQuery => {
    if (!searchQuery.trim()) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Simulate realistic search delay
    setTimeout(() => {
      const filtered = allBlogs
        .filter(blog => {
          const titleMatch = blog.title?.toLowerCase().includes(searchQuery.toLowerCase());
          const descMatch = blog.description?.toLowerCase().includes(searchQuery.toLowerCase());
          const tagsMatch = blog.tags?.some(tag =>
            tag.toLowerCase().includes(searchQuery.toLowerCase())
          );
          return titleMatch || descMatch || tagsMatch;
        })
        .slice(0, 5); // Limit to 5 results

      setResults(filtered);
      setIsLoading(false);
    }, 300); // 300ms delay for better UX
  };

  useEffect(() => {
    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Debounce search
    searchTimeoutRef.current = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, allBlogs]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={searchRef}>
      {/* Search Button - tích hợp vào header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-label="Tìm kiếm bài viết"
      >
        <svg
          className="w-5 h-5 text-gray-600 dark:text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>

      {/* Search Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-3">
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              autoFocus
            />
          </div>

          {/* Search Results */}
          <div className="max-h-96 overflow-y-auto">
            {/* Loading State */}
            {isLoading && (
              <div className="px-3 py-8 text-center">
                <LoadingSpinner size="md" color="primary" text="Đang tìm kiếm..." />
              </div>
            )}

            {/* No Results */}
            {!isLoading && query.trim() && results.length === 0 && (
              <div className="px-3 py-4 text-gray-500 text-center">
                <svg
                  className="w-12 h-12 mx-auto mb-3 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="font-medium">Không tìm thấy kết quả</p>
                <p className="text-sm text-gray-400 mt-1">Thử từ khóa khác</p>
              </div>
            )}

            {/* Results */}
            {!isLoading &&
              results.map(blog => (
                <a
                  key={blog._id}
                  href={blog.url}
                  className="block px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-t border-gray-100 dark:border-gray-700"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">
                    {blog.title}
                  </div>
                  {blog.description && (
                    <div className="text-gray-600 dark:text-gray-300 text-xs mt-1 line-clamp-2">
                      {blog.description}
                    </div>
                  )}
                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {blog.tags.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </a>
              ))}
          </div>

          {/* Search Footer */}
          {!isLoading && query.trim() && results.length > 0 && (
            <div className="px-3 py-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-500 text-center">
              Nhấn Enter để xem tất cả kết quả
            </div>
          )}
        </div>
      )}
    </div>
  );
}
