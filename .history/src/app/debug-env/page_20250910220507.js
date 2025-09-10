'use client'
import { useEffect, useState } from 'react';

export default function EnvDebugger() {
  const [envVars, setEnvVars] = useState({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Get all NEXT_PUBLIC_ environment variables
    const allEnvVars = {};
    Object.keys(process.env).forEach(key => {
      if (key.startsWith('NEXT_PUBLIC_')) {
        allEnvVars[key] = process.env[key];
      }
    });
    
    setEnvVars(allEnvVars);
  }, []);

  if (!isClient) {
    return <div>Loading environment debug info...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          🔧 Environment Variables Debug
        </h1>

        {/* Environment Check */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Environment Check</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Mode:</span> 
              <span className="ml-2">{process.env.NODE_ENV}</span>
            </div>
            <div>
              <span className="font-medium">Hostname:</span> 
              <span className="ml-2">{typeof window !== 'undefined' ? window.location.hostname : 'SSR'}</span>
            </div>
            <div>
              <span className="font-medium">Protocol:</span> 
              <span className="ml-2">{typeof window !== 'undefined' ? window.location.protocol : 'SSR'}</span>
            </div>
            <div>
              <span className="font-medium">Origin:</span> 
              <span className="ml-2">{typeof window !== 'undefined' ? window.location.origin : 'SSR'}</span>
            </div>
          </div>
        </div>

        {/* Environment Variables */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">NEXT_PUBLIC_ Environment Variables</h2>
          {Object.keys(envVars).length > 0 ? (
            <div className="space-y-3">
              {Object.entries(envVars).map(([key, value]) => (
                <div key={key} className="flex flex-col md:flex-row md:items-center border-b border-gray-200 dark:border-gray-700 pb-2">
                  <div className="font-medium text-blue-600 md:w-1/3">{key}:</div>
                  <div className="text-gray-600 dark:text-gray-400 font-mono text-sm break-all md:w-2/3">
                    {value ? (
                      <span className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                        {value}
                      </span>
                    ) : (
                      <span className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded">
                        NOT SET
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-red-600 text-lg mb-2">⚠️ No NEXT_PUBLIC_ environment variables found!</div>
              <p className="text-gray-600 dark:text-gray-400">
                This might indicate an issue with environment variable loading.
              </p>
            </div>
          )}
        </div>

        {/* Browser APIs Check */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Browser APIs Check</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">localStorage:</span> 
              <span className="ml-2">{typeof window !== 'undefined' && window.localStorage ? '✅ Available' : '❌ Not available'}</span>
            </div>
            <div>
              <span className="font-medium">sessionStorage:</span> 
              <span className="ml-2">{typeof window !== 'undefined' && window.sessionStorage ? '✅ Available' : '❌ Not available'}</span>
            </div>
            <div>
              <span className="font-medium">gtag (GA):</span> 
              <span className="ml-2">{typeof window !== 'undefined' && window.gtag ? '✅ Available' : '❌ Not available'}</span>
            </div>
            <div>
              <span className="font-medium">dataLayer (GTM):</span> 
              <span className="ml-2">{typeof window !== 'undefined' && window.dataLayer ? '✅ Available' : '❌ Not available'}</span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">🔧 Deployment Instructions</h2>
          <div className="space-y-3 text-sm">
            <p><strong>For production deployment, add these environment variables to your hosting platform:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><code>NEXT_PUBLIC_GA_MEASUREMENT_ID=G-369M1Q01X2</code></li>
              <li><code>NEXT_PUBLIC_GTM_ID=GTM-T32WXF8L</code></li>
              <li><code>NEXT_PUBLIC_SUPABASE_URL=your_supabase_url</code></li>
              <li><code>NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key</code></li>
            </ul>
            <p className="mt-3">
              <strong>Common hosting platforms:</strong> Vercel, Netlify, Railway, Heroku - all have environment variable settings in their dashboard.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <a 
            href="/analytics"
            className="inline-flex items-center text-blue-500 hover:text-blue-600 font-medium mr-4"
          >
            ← Back to Analytics
          </a>
          <a 
            href="/"
            className="inline-flex items-center text-blue-500 hover:text-blue-600 font-medium"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
