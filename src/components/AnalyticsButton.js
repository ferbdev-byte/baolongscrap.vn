'use client'
import { useState } from 'react';

const AnalyticsButton = () => {
  const [showData, setShowData] = useState(false);
  const [data, setData] = useState([]);

  const loadData = () => {
    if (typeof window !== 'undefined') {
      try {
        const analyticsData = JSON.parse(localStorage.getItem('analytics_data') || '[]');
        setData(analyticsData);
        setShowData(true);
      } catch (error) {
        console.warn('Failed to load analytics data:', error);
      }
    }
  };

  if (showData) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-bold">📊 Analytics Data</h2>
            <button
              onClick={() => setShowData(false)}
              className="text-2xl"
            >
              ×
            </button>
          </div>
          <div className="p-4">
            <p className="mb-4">Total Records: {data.length}</p>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {data.slice(-20).reverse().map((item, index) => (
                <div key={index} className="text-sm bg-slate-100 dark:bg-slate-700 p-2 rounded">
                  <div><strong>Type:</strong> {item.type}</div>
                  <div><strong>Page:</strong> {item.pagePath || item.eventName}</div>
                  <div><strong>Time:</strong> {new Date(item.timestamp).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={loadData}
      className="fixed bottom-4 left-4 z-40 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-xl shadow-lg transition-all duration-300 flex items-center gap-2"
    >
      <span>📊</span>
      <span>Analytics</span>
    </button>
  );
};

export default AnalyticsButton;
