// Accessibility utility functions and hooks
import { useEffect, useRef } from 'react';

// Hook for managing focus trap
export const useFocusTrap = (isActive) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const container = containerRef.current;
    if (!container) return;

    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
      
      if (e.key === 'Escape') {
        // Allow parent components to handle escape
        const escapeEvent = new CustomEvent('focustrap:escape');
        container.dispatchEvent(escapeEvent);
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    firstElement?.focus();

    return () => {
      container.removeEventListener('keydown', handleKeyDown);
    };
  }, [isActive]);

  return containerRef;
};

// Hook for managing skip links
export const useSkipLinks = () => {
  useEffect(() => {
    const skipLinks = document.querySelectorAll('a[href^="#"]');
    
    skipLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        const target = document.querySelector(href);
        
        if (target) {
          e.preventDefault();
          target.focus();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);
};

// Generate unique IDs for form elements
export const useId = (prefix = 'id') => {
  const idRef = useRef(null);
  
  if (idRef.current === null) {
    idRef.current = `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
  }
  
  return idRef.current;
};

// Announce to screen readers
export const announceToScreenReader = (message, priority = 'polite') => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

// Keyboard navigation utilities
export const KEYBOARD_KEYS = {
  ENTER: 'Enter',
  SPACE: ' ',
  ESCAPE: 'Escape',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
  HOME: 'Home',
  END: 'End',
  TAB: 'Tab'
};

export const isActivationKey = (key) => {
  return key === KEYBOARD_KEYS.ENTER || key === KEYBOARD_KEYS.SPACE;
};

// Color contrast utilities (basic implementation)
export const getContrastRatio = (color1, color2) => {
  // This is a simplified implementation
  // In a real app, you'd use a proper color contrast library
  const luminance1 = getLuminance(color1);
  const luminance2 = getLuminance(color2);
  
  const brightest = Math.max(luminance1, luminance2);
  const darkest = Math.min(luminance1, luminance2);
  
  return (brightest + 0.05) / (darkest + 0.05);
};

const getLuminance = (color) => {
  // Simplified luminance calculation
  // In production, use a proper color library
  return 0.5; // Placeholder
};

// ARIA label generators
export const generateAriaLabel = {
  button: (action, context) => `${action}${context ? ` ${context}` : ''}`,
  link: (destination, context) => `Đi đến ${destination}${context ? ` ${context}` : ''}`,
  form: (type, required = false) => `${type}${required ? ' (bắt buộc)' : ''}`,
  status: (status, details) => `Trạng thái: ${status}${details ? `, ${details}` : ''}`
};

const accessibility = {
  useFocusTrap,
  useSkipLinks,
  useId,
  announceToScreenReader,
  KEYBOARD_KEYS,
  isActivationKey,
  generateAriaLabel
};

export default accessibility;