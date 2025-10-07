'use client';

import { useEffect } from 'react';

/**
 * Tawk.to Live Chat Widget Component
 *
 * Integrates Tawk.to chat widget for customer support
 * Property ID: 68e5809bd9f6331950c5f92c
 * Widget ID: 1j707sol1
 */
export default function TawkToChat() {
  useEffect(() => {
    // Check if Tawk.to script is already loaded
    if (typeof window !== 'undefined' && !window.Tawk_API) {
      // Initialize Tawk_API
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();

      // Create and inject script
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://embed.tawk.to/68e5809bd9f6331950c5f92c/1j707sol1';
      script.charset = 'UTF-8';
      script.setAttribute('crossorigin', '*');

      // Insert script before first script tag
      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(script, firstScript);

      // Optional: Customize widget appearance
      window.Tawk_API.onLoad = function () {
        console.log('✅ Tawk.to chat widget loaded successfully');

        // You can customize here:
        // window.Tawk_API.setAttributes({
        //   'name': 'Customer Name',
        //   'email': 'customer@email.com',
        // });
      };

      // Optional: Track chat events
      window.Tawk_API.onChatStarted = function () {
        console.log('💬 Chat started');
      };

      window.Tawk_API.onChatEnded = function () {
        console.log('👋 Chat ended');
      };
    }

    // Cleanup function
    return () => {
      // Optional: Hide widget on component unmount
      if (window.Tawk_API && window.Tawk_API.hideWidget) {
        // window.Tawk_API.hideWidget();
      }
    };
  }, []);

  // This component doesn't render anything visible
  // The Tawk.to widget is injected by the script
  return null;
}
