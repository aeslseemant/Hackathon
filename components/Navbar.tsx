
import React from 'react';
import { Terminal } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onRegister: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onRegister }) => {
  const navItems = [
    { id: 'intro', label: 'HOME' },
    { id: 'objectives', label: 'MISSION' },
    { id: 'timeline', label: 'TIMELINE' },
    { id: 'tools', label: 'TOOLS' },
    { id: 'rules', label: 'RULES' },
    { id: 'prizes', label: 'REWARDS' },
    { id: 'chat', label: 'HELP' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/85 border-b border-green-900 backdrop-blur-md transition-all duration-300">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        {/* Brand Icon */}
        <div 
          className="hidden md:flex items-center gap-2 text-green-500 font-bold cursor-pointer hover:text-green-400 transition-colors"
          onClick={() => handleNavClick('intro')}
        >
          <Terminal size={18} />
          <span className="tracking-tighter">_HACK_26</span>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-x-auto no-scrollbar flex items-center gap-2 md:gap-4 mask-fade-right">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap font-mono text-[10px] md:text-xs px-2 py-1 rounded transition-all duration-300
                  ${isActive 
                    ? 'bg-green-600 text-black font-bold shadow-[0_0_10px_rgba(0,255,0,0.4)]' 
                    : 'text-green-600 hover:text-green-300 hover:bg-green-900/20'
                  }`}
              >
                {isActive ? `> ${item.label} <` : `[ ${item.label} ]`}
              </button>
            );
          })}
        </div>

        {/* Register Button */}
        <button
          onClick={() => {
            onRegister();
          }}
          className="bg-green-700 hover:bg-green-500 text-black font-bold px-3 py-1.5 text-xs md:text-sm transition-all hover:shadow-[0_0_15px_#00ff00] whitespace-nowrap flex-shrink-0 border border-green-500"
          style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
        >
          REGISTER.EXE
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
