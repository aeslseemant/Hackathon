import React from 'react';
import { X, Minus, Square } from 'lucide-react';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children, width = 'max-w-2xl' }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`relative w-full ${width} bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(0,255,0,0.15)] flex flex-col max-h-[90vh]`}>
        {/* Title Bar */}
        <div className="flex items-center justify-between px-2 py-1 bg-green-900/30 border-b border-green-500 select-none">
          <div className="flex items-center gap-2">
            <span className="text-xs text-green-400 font-bold uppercase tracking-wider">
              TERMINAL :: {title}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1 hover:bg-green-800 text-green-500" title="Minimize"><Minus size={14} /></button>
            <button className="p-1 hover:bg-green-800 text-green-500" title="Maximize"><Square size={12} /></button>
            <button onClick={onClose} className="p-1 hover:bg-red-900 hover:text-red-500 text-green-500" title="Close"><X size={14} /></button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar font-mono text-sm md:text-base text-green-300">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;