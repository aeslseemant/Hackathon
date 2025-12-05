import React, { useState, useEffect, useRef } from 'react';
import { Send, Cpu } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageStreamToAi } from '../services/geminiService';
import Typewriter from './Typewriter';

const GeminiTerminal: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: 'AI CORE ONLINE. WAITING FOR INPUT...', 
      timestamp: new Date().toLocaleTimeString() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const userText = input;
    const userMsg: ChatMessage = {
      role: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString()
    };
    
    setInput('');
    setIsStreaming(true);

    // Add user message and a placeholder for model response
    setMessages(prev => [
      ...prev, 
      userMsg,
      {
        role: 'model',
        text: '',
        timestamp: new Date().toLocaleTimeString()
      }
    ]);

    try {
      for await (const chunk of sendMessageStreamToAi(userText)) {
        setMessages(prev => {
          const newHistory = [...prev];
          const lastMsg = newHistory[newHistory.length - 1];
          // Ensure we are updating the model's message
          if (lastMsg.role === 'model') {
            lastMsg.text += chunk;
          }
          return newHistory;
        });
      }
    } catch (err) {
      console.error("Stream failed", err);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="flex flex-col h-[60vh] min-h-[400px]">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 custom-scrollbar" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[90%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
              <span className="text-[10px] text-green-700 block mb-1">
                [{msg.timestamp}] {msg.role === 'user' ? 'USR_CMD' : 'SYS_OUT'}
              </span>
              <div className={`p-2 border ${msg.role === 'user' ? 'border-green-700 bg-green-900/10' : 'border-transparent'}`}>
                 {/* Only use Typewriter for the very first welcome message or if it's static history. 
                     For the active streaming message, render text directly. */}
                 {msg.role === 'model' && idx === 0 ? (
                    <Typewriter text={msg.text} speed={10} />
                 ) : (
                    <span className="whitespace-pre-wrap leading-relaxed">
                      {msg.text}
                      {/* Show cursor on the last message if streaming */}
                      {msg.role === 'model' && idx === messages.length - 1 && isStreaming && (
                        <span className="animate-blink inline-block w-2 h-4 bg-green-500 ml-1 align-middle"></span>
                      )}
                    </span>
                 )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex gap-2 border-t border-green-800 pt-4">
        <span className="text-green-500 py-2">{'>'}</span>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isStreaming ? "PROCESSING DATA STREAM..." : "ENTER QUERY..."}
          disabled={isStreaming}
          className="flex-1 bg-transparent border-none outline-none text-green-300 font-mono placeholder-green-800 focus:ring-0 disabled:opacity-50"
        />
        <button 
          type="submit" 
          disabled={isStreaming || !input.trim()}
          className="px-4 py-2 bg-green-900/30 text-green-400 hover:bg-green-800/50 disabled:opacity-50 border border-green-700 hover:box-glow transition-all disabled:cursor-not-allowed"
        >
          {isStreaming ? (
            <div className="flex items-center gap-2">
              <Cpu size={16} className="animate-spin" />
              <span>BUSY</span>
            </div>
          ) : (
            'EXECUTE'
          )}
        </button>
      </form>
    </div>
  );
};

export default GeminiTerminal;