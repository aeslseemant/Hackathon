
import React, { useRef, useEffect, useState } from 'react';
import Typewriter from './Typewriter';

interface TerminalSectionProps {
  id: string;
  command: string;
  children: React.ReactNode | ((isActive: boolean) => React.ReactNode);
  className?: string;
}

const TerminalSection: React.FC<TerminalSectionProps> = ({ id, command, children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [commandFinished, setCommandFinished] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only trigger once
        }
      },
      { threshold: 0.1 } // Trigger when 10% visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      id={id} 
      ref={sectionRef} 
      className={`mb-16 border-l-2 pl-4 py-2 transition-colors duration-500 ${isVisible ? 'border-green-900' : 'border-transparent'} ${className}`}
    >
      <div className="flex items-center gap-2 text-green-400 font-bold mb-4 font-mono text-sm md:text-base min-h-[1.5rem]">
        {isVisible && (
          <>
            <span className="text-blue-500 select-none">user@aakash:~/hackathon$</span>
            {commandFinished ? (
              // Render static text once finished to guarantee it never re-types
              <span className="text-green-300">{command}</span>
            ) : (
              <Typewriter 
                text={command} 
                speed={30} 
                cursor 
                className="text-green-300"
                onComplete={() => setCommandFinished(true)} 
              />
            )}
          </>
        )}
      </div>
      
      <div className={`transition-all duration-500 ${commandFinished ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        {typeof children === 'function' ? children(commandFinished) : (commandFinished ? children : null)}
      </div>
    </div>
  );
};

export default TerminalSection;
