'use client'
import { useState } from 'react';
import AnalyticsDashboard from './AnalyticsDashboard';

const AnalyticsButton = () => {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowDashboard(true)}
        className="fixed bottom-4 left-4 z-40 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
        title="Xem Analytics Dashboard"
      >
        <span className="text-lg">📊</span>
        <span className="font-medium">Analytics</span>
      </button>

      <AnalyticsDashboard 
        isOpen={showDashboard} 
        onClose={() => setShowDashboard(false)} 
      />
    </>
  );
};

export default AnalyticsButton;
