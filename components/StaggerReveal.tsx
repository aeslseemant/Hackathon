import React, { useState, useEffect } from 'react';

interface StaggerRevealProps {
  children: React.ReactNode;
  delay?: number;
  interval?: number;
  isActive: boolean;
}

const StaggerReveal: React.FC<StaggerRevealProps> = ({ 
  children, 
  delay = 0, 
  interval = 100,
  isActive 
}) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const items = React.Children.toArray(children);

  useEffect(() => {
    if (!isActive) return;

    let timer: ReturnType<typeof setTimeout>;
    let intervalId: ReturnType<typeof setInterval>;

    const start = () => {
      intervalId = setInterval(() => {
        setVisibleCount(prev => {
          if (prev < items.length) return prev + 1;
          clearInterval(intervalId);
          return prev;
        });
      }, interval);
    };

    if (delay > 0) {
      timer = setTimeout(start, delay);
    } else {
      start();
    }

    return () => {
      clearTimeout(timer);
      clearInterval(intervalId);
    };
  }, [isActive, items.length, delay, interval]);

  return (
    <>
      {items.map((child, index) => (
        <div 
          key={index} 
          className={`transition-all duration-300 ${
            index < visibleCount 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 -translate-x-4'
          }`}
        >
          {child}
        </div>
      ))}
    </>
  );
};

export default StaggerReveal;