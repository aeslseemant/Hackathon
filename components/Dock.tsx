import React from 'react';
import { Terminal, FileText, MessageSquare, BookOpen } from 'lucide-react';
import { ModalType } from '../types';

interface DockProps {
  onOpenModal: (type: ModalType) => void;
  onScrollTo: (id: string) => void;
}

const Dock: React.FC<DockProps> = ({ onOpenModal, onScrollTo }) => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-40 flex justify-center pb-4 pt-10 pointer-events-none bg-gradient-to-t from-black to-transparent">
      <div className="pointer-events-auto flex items-center gap-2 md:gap-4 bg-black/80 border border-green-900 px-4 py-3 rounded-t-lg backdrop-blur-md shadow-[0_0_20px_rgba(0,255,0,0.2)]">
        
        <DockItem 
          icon={<Terminal size={20} />} 
          label="./intro.sh" 
          onClick={() => onScrollTo('intro')} 
        />
        
        <DockItem 
          icon={<BookOpen size={20} />} 
          label="./rules.md" 
          onClick={() => onScrollTo('rules')} 
        />
        
        <div className="w-px h-8 bg-green-900 mx-2"></div>
        
        <DockItem 
          icon={<FileText size={20} />} 
          label="./register.exe" 
          onClick={() => onOpenModal(ModalType.REGISTER)} 
          highlight 
        />
        <DockItem 
          icon={<MessageSquare size={20} />} 
          label="./ask_ai.sh" 
          onClick={() => onOpenModal(ModalType.AI_ASSISTANT)} 
          highlight
        />

      </div>
    </div>
  );
};

const DockItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; highlight?: boolean }> = ({ 
  icon, label, onClick, highlight 
}) => (
  <button 
    onClick={onClick}
    className={`group flex flex-col items-center gap-1 p-2 rounded hover:bg-green-900/30 transition-all active:scale-95 ${highlight ? 'text-green-300' : 'text-green-600'}`}
    title={label}
  >
    <div className={`p-2 rounded border ${highlight ? 'border-green-400 bg-green-900/20 box-glow' : 'border-green-800 bg-black'}`}>
      {icon}
    </div>
    <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 absolute -top-8 bg-black border border-green-500 px-2 py-1 transition-opacity whitespace-nowrap z-50">
      {label}
    </span>
  </button>
);

export default Dock;