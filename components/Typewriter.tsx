import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
  className?: string;
  cursor?: boolean;
  preserveWhitespace?: boolean;
}

const Typewriter: React.FC<TypewriterProps> = ({ 
  text, 
  speed = 30, 
  delay = 0, 
  onComplete,
  className = "",
  cursor = false,
  preserveWhitespace = false
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    if (delay > 0 && !hasStarted) {
      timeout = setTimeout(() => setHasStarted(true), delay);
      return () => clearTimeout(timeout);
    } else {
      setHasStarted(true);
    }
  }, [delay, hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    
    let index = 0;
    // Clear previous state if text changes
    setDisplayedText('');
    setIsComplete(false);

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        if (onComplete) onComplete();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [hasStarted, text, speed]);

  return (
    <span className={`${className} ${preserveWhitespace ? 'whitespace-pre-wrap' : ''}`}>
      {displayedText}
      {cursor && !isComplete && <span className="animate-blink inline-block w-2 h-4 bg-green-500 align-middle ml-1"></span>}
    </span>
  );
};

export default Typewriter;