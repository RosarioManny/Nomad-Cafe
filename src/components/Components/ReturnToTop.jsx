import { useState, useEffect } from 'react';
import { theme } from '../../styles/themes';

export const ReturnToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
        ${theme.color.text.light}
        fixed bottom-6 right-6 z-50 p-2 
        bg-espresso 
        shadow-lg 
        transition-all duration-300 transform ease-in-out
        hover:bg-gamboge hover:scale-105 hover:ring-espresso hover:ring-2
        active:bg-gamboge active:ring-espresso active:ring-opacity-80
        focus:bg-gamboge focus:ring-espresso focus:ring-opacity-80
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        
      `}
      aria-label="Return to top"
    >
      <span className="text-lg">↑</span>
      <p>Top</p>
    </button>
  );
};