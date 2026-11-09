'use client';
import React, { useState, useEffect, useRef } from 'react';

/**
 * Ultra-Smooth Typing Effect Component with Hardware Acceleration
 * @param {string} text - The text to type out
 * @param {number} speed - Typing speed in milliseconds (default: 50ms)
 * @param {string} className - Additional CSS classes
 * @param {boolean} loop - Whether to loop the animation (default: false)
 * @param {number} pauseAfter - Pause duration after completing text (default: 2000ms)
 */
const TypingEffect = ({ 
  text = '', 
  speed = 50, 
  className = '',
  loop = false,
  pauseAfter = 2000,
  showCursor = true,
  textClassName = 'text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-hover to-emerald-400'
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const indexRef = useRef(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    // Reset khi text thay đổi
    setDisplayedText('');
    indexRef.current = 0;

    const typeNextChar = () => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.substring(0, indexRef.current + 1));
        indexRef.current += 1;
        timeoutRef.current = setTimeout(typeNextChar, speed);
      } else if (loop) {
        timeoutRef.current = setTimeout(() => {
          setDisplayedText('');
          indexRef.current = 0;
          timeoutRef.current = setTimeout(typeNextChar, speed);
        }, pauseAfter);
      }
    };

    // Bắt đầu animation
    timeoutRef.current = setTimeout(typeNextChar, 100);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, speed, loop, pauseAfter]);

  // Nếu không có text hoặc displayedText, không render gì
  if (!text) return null;

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className={textClassName}>
        {displayedText || '\u00A0'}
      </span>
      {showCursor && (
        <span className="ml-1 w-0.5 h-6 bg-cyan-400 animate-pulse inline-block"></span>
      )}
    </span>
  );
};

export default TypingEffect;
