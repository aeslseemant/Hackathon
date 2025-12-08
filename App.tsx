import React, { useState, useEffect } from 'react';
import MatrixRain from './components/MatrixRain';
import TerminalSection from './components/TerminalSection';
import Typewriter from './components/Typewriter';
import Modal from './components/Modal';
import GeminiTerminal from './components/GeminiTerminal';
import RegistrationForm from './components/RegistrationForm';
import StaggerReveal from './components/StaggerReveal';
import Navbar from './components/Navbar';
import { ASCII_LOGO, TIMELINE_DATA, TOOLS_DATA, RULES_TEXT } from './constants';
import { ModalType } from './types';
import { Terminal, Shield, Cpu, ChevronRight, Lock, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(ModalType.NONE);
  const [bootSequence, setBootSequence] = useState(false);
  const [showHero, setShowHero] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');

  // Initial Boot Sequence
  useEffect(() => {
    const timer = setTimeout(() => setBootSequence(true), 500);
    const heroTimer = setTimeout(() => setShowHero(true), 2500);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(heroTimer);
    };
  }, []);

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['intro', 'objectives', 'timeline', 'tools', 'rules', 'prizes', 'chat'];
      
      // Calculate which section is currently active based on scroll position
      // Using a center-screen offset strategy
      const scrollPosition = window.scrollY + (window.innerHeight / 3);

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [bootSequence]); // Re-run when boot sequence finishes and content renders

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed navbar
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-green-500 font-mono overflow-x-hidden selection:bg-green-900 selection:text-white pb-10">
      {/* Background Effects */}
      <MatrixRain />
      <div className="scanlines" />
      <div className="vignette" />

      {/* Floating Navbar */}
      {bootSequence && (
        <Navbar 
          activeSection={activeSection} 
          onNavigate={scrollToSection} 
          onRegister={() => setActiveModal(ModalType.REGISTER)} 
        />
      )}

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto p-4 md:p-8">
        
        {/* Boot Sequence Loader */}
        {!bootSequence && (
          <div className="h-screen flex items-center justify-center">
            <div className="text-sm md:text-base">
              <Typewriter text="INITIALIZING SYSTEM..." speed={50} />
              <br/>
              <span className="text-green-800">LOADING MODULES... [OK]</span>
            </div>
          </div>
        )}

        {/* Actual Content */}
        {bootSequence && (
          <>
            {/* Header / Intro */}
            <div id="intro" className="mb-20 pt-24 min-h-[60vh] flex flex-col justify-center">
              <pre className="text-[6px] md:text-[10px] lg:text-xs leading-none tracking-tighter text-green-400 opacity-80 mb-6 whitespace-pre font-bold select-none text-glow hidden sm:block">
                {ASCII_LOGO}
              </pre>
              <div className="sm:hidden text-2xl font-bold mb-4 border-b border-green-500 pb-2 pt-8">
                 AAKASH HACKATHON 2026
              </div>

              <div className="space-y-2 mb-8">
                 <div className="flex items-center gap-2 text-sm md:text-base">
                   <span className="text-blue-500">root@system:~$</span>
                   <Typewriter text="./init_hackathon.sh --force" speed={40} className="text-green-300 font-bold" cursor />
                 </div>
                 {showHero && (
                   <div className="pl-4 border-l border-green-800 ml-1 space-y-4 animate-in fade-in slide-in-from-left-4 duration-700">
                      <p className="text-lg md:text-2xl text-white font-bold">
                        Welcome to <span className="text-green-400 bg-green-900/30 px-1">Hackathon 2026</span>
                      </p>
                      <p className="max-w-xl text-green-400/80">
                        > STATUS: RECRUITING<br/>
                        > MISSION: BUILD. LEARN. TRANSFORM.<br/>
                      </p>
                      <div className="flex gap-4 pt-4">
                        <button 
                          onClick={() => setActiveModal(ModalType.REGISTER)}
                          className="bg-green-600 text-black font-bold px-6 py-2 hover:bg-green-500 hover:shadow-[0_0_15px_#00ff00] transition-all"
                          style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
                        >
                          [ EXECUTE REGISTRATION ]
                        </button>
                      </div>
                   </div>
                 )}
              </div>
            </div>

            {/* Objectives Section */}
            <TerminalSection id="objectives" command="cat ./mission_objectives.txt">
               {(isActive) => (
                 <div className="grid md:grid-cols-3 gap-6">
                   <StaggerReveal isActive={isActive} interval={200}>
                     {[
                       { title: "BUILD REAL PRODUCTS", icon: <Cpu />, desc: "Create functional products for Aakash or Edtech only" },
                       { title: "UPSKILL WITH AI", icon: <Terminal />, desc: "Mandatory adoption of modern AI-assisted development." },
                       { title: "TEAM SYNERGY", icon: <Shield />, desc: "Collaborate in units of 2-7 members to solve core Aakash problems." }
                     ].map((item, idx) => (
                       <div key={idx} className="h-full border border-green-800 bg-green-900/10 p-4 hover:border-green-500 hover:bg-green-900/20 transition-all group flex flex-col">
                         <div className="mb-2 text-green-400 group-hover:text-white transition-colors">{item.icon}</div>
                         <h3 className="font-bold mb-2 group-hover:text-glow">{item.title}</h3>
                         <p className="text-sm text-green-600 group-hover:text-green-400">{item.desc}</p>
                       </div>
                     ))}
                   </StaggerReveal>
                 </div>
               )}
            </TerminalSection>

            {/* Timeline Section */}
            <TerminalSection id="timeline" command="./show_timeline.py">
               {(isActive) => (
                 <div className="font-mono text-sm space-y-2">
                   <StaggerReveal isActive={isActive} interval={100}>
                     {TIMELINE_DATA.map((t, i) => (
                       <div key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 hover:bg-green-900/20 p-1 border-b border-green-900/30 md:border-none pb-2 md:pb-1">
                          <span className="text-green-600 min-w-[120px]">{t.date}</span>
                          <span className="text-green-300 flex-1 flex items-center gap-2">
                            <ChevronRight size={12} /> {t.event}
                          </span>
                          <span className={`text-xs ${t.status === '[COMPLETE]' ? 'text-green-500' : 'text-green-800'}`}>
                            {t.status}
                          </span>
                       </div>
                     ))}
                   </StaggerReveal>
                 </div>
               )}
            </TerminalSection>

            {/* Tools Section */}
            <TerminalSection id="tools" command="ls -la ./authorized_tools/">
              {(isActive) => (
                <div className="grid md:grid-cols-2 gap-8">
                  <StaggerReveal isActive={isActive} interval={250}>
                    {TOOLS_DATA.map((cat, i) => (
                       <div key={i} className="mb-4">
                          <div className="text-green-500 font-bold mb-2 border-b border-green-800 inline-block pr-8">
                            drwx-- {cat.role}
                          </div>
                          <ul className="pl-4 space-y-1">
                            <StaggerReveal isActive={isActive} interval={50} delay={i * 200}>
                              {cat.tools.map((tool, j) => (
                                <li key={j} className="flex items-center gap-2 text-sm text-green-400/80 transition-colors group/link">
                                  <span className="text-[10px] text-green-700 select-none">-rwx</span>
                                  <a 
                                    href={tool.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="hover:text-white hover:underline decoration-green-500/50 underline-offset-4 flex items-center gap-1"
                                  >
                                    {tool.name}
                                    <ExternalLink size={10} className="opacity-50" />
                                  </a>
                                </li>
                              ))}
                            </StaggerReveal>
                          </ul>
                       </div>
                    ))}
                  </StaggerReveal>
                </div>
              )}
            </TerminalSection>

             {/* Rules Section */}
             <TerminalSection id="rules" command="cat ./rules.md | grep 'IMPORTANT'">
               {(isActive) => (
                 <div className="border border-green-900 bg-black p-4 md:p-6 shadow-[inset_0_0_20px_rgba(0,50,0,0.2)]">
                    {/* Render the rules as one big typing block */}
                    {isActive && (
                      <Typewriter 
                        text={RULES_TEXT} 
                        speed={5} 
                        className="font-mono text-xs md:text-sm leading-relaxed text-green-300"
                        preserveWhitespace
                      />
                    )}
                 </div>
               )}
            </TerminalSection>

            {/* Prizes Section - LOCKED */}
            <TerminalSection id="prizes" command="./decrypt_rewards.sh">
               {(isActive) => (
                 <div className="relative border-2 border-red-900/50 bg-black/80 p-8 flex flex-col items-center justify-center text-center overflow-hidden group min-h-[300px]">
                   
                   {/* Background noise/pattern */}
                   <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,0,0,0.05)_25%,rgba(255,0,0,0.05)_50%,transparent_50%,transparent_75%,rgba(255,0,0,0.05)_75%,rgba(255,0,0,0.05)_100%)] bg-[length:10px_10px] pointer-events-none"></div>
                   
                   <div className={`relative z-10 ${isActive ? 'animate-pulse' : 'opacity-0'}`}>
                     <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-red-600 bg-red-900/10 mb-6 shadow-[0_0_15px_rgba(255,0,0,0.4)]">
                       <Lock size={32} className="text-red-500" />
                     </div>
                     
                     <h3 className="text-3xl font-bold text-red-500 tracking-widest mb-2 glitch-text">ACCESS DENIED</h3>
                     
                     <div className="space-y-1 text-red-400/80 font-mono text-sm">
                       <p>ERROR: ENCRYPTION_KEY_MISSING</p>
                       <p>SECURITY_LEVEL: 5 (MAXIMUM)</p>
                     </div>
                     
                     <div className="mt-6 border border-red-900 bg-red-950/30 px-4 py-2 inline-block">
                       <p className="text-red-300 text-xs tracking-wider">
                         DECRYPTION SCHEDULED: <span className="text-white font-bold">JAN 15, 2025</span>
                       </p>
                     </div>
                   </div>

                   {/* Fake binary stream */}
                   <div className="absolute bottom-2 left-4 text-[8px] text-red-900/50 font-mono select-none hidden md:block">
                     01001001 01001110 01010110 01000001 01001100 01001001 01000100
                   </div>
                 </div>
               )}
            </TerminalSection>

            {/* AI Assistant Section */}
            <TerminalSection id="chat" command="./establish_uplink.sh --secure">
              {(isActive) => isActive && (
                <div className="border border-green-800 bg-green-900/5 p-4 shadow-[inset_0_0_20px_rgba(0,50,0,0.3)] animate-in fade-in duration-500">
                  <p className="text-green-600 text-xs mb-4 border-b border-green-900/50 pb-2">
                     // CONNECTION ESTABLISHED. AI CORE LISTENING ON PORT 8080...
                  </p>
                  <GeminiTerminal />
                </div>
              )}
            </TerminalSection>
            
          </>
        )}
      </div>

      {/* Modals */}
      {activeModal === ModalType.REGISTER && (
        <Modal title="REGISTRATION_FORM.exe" onClose={() => setActiveModal(ModalType.NONE)}>
          <div className="space-y-4">
            <p className="text-green-400 mb-4">ENTER TEAM DETAILS TO INITIATE PROTOCOL.</p>
            <RegistrationForm onSuccess={() => setTimeout(() => setActiveModal(ModalType.NONE), 3000)} />
          </div>
        </Modal>
      )}

    </div>
  );
};

export default App;