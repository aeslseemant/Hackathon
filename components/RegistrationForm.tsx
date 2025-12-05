import React, { useState } from 'react';
import { Plus, Trash2, Save, User, MapPin, Building, Users, AlertTriangle } from 'lucide-react';

interface Member {
  name: string;
  email: string;
}

const RegistrationForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const [teamName, setTeamName] = useState('');
  const [location, setLocation] = useState('');
  const [members, setMembers] = useState<Member[]>([
    { name: '', email: '' },
    { name: '', email: '' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addMember = () => {
    if (members.length < 7) {
      setMembers([...members, { name: '', email: '' }]);
    }
  };

  const removeMember = (index: number) => {
    if (members.length > 2) {
      const newMembers = [...members];
      newMembers.splice(index, 1);
      setMembers(newMembers);
      setError(null);
    }
  };

  const updateMember = (index: number, field: keyof Member, value: string) => {
    const newMembers = [...members];
    newMembers[index][field] = value;
    setMembers(newMembers);
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation: Check if all emails end with @aesl.in
    const invalidMemberIndex = members.findIndex(
      m => !m.email.toLowerCase().endsWith('@aesl.in')
    );

    if (invalidMemberIndex !== -1) {
      setError(`UNIT 0${invalidMemberIndex + 1}: ACCESS DENIED. EMAIL MUST END WITH @aesl.in`);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onSuccess) onSuccess();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 border border-green-500/30 bg-green-900/10 rounded-sm min-h-[300px]">
        <div className="w-16 h-16 rounded-full border-2 border-green-400 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,0,0.3)] animate-pulse">
          <Save className="w-8 h-8 text-green-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-green-300 mb-2">REGISTRATION CONFIRMED</h3>
          <p className="text-green-600 font-mono text-sm">
            DATA PACKET RECEIVED. TEAM '{teamName.toUpperCase()}' REGISTERED.<br/>
            REFERENCE ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </div>
        <button 
          onClick={() => setIsSuccess(false)}
          className="px-6 py-2 bg-green-900/50 hover:bg-green-800 text-green-400 border border-green-600 font-mono text-sm transition-all"
        >
          [ ACKNOWLEDGE ]
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-300">
      
      {/* Team Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-green-400 border-b border-green-800 pb-1 mb-3">
          <Building size={16} />
          <span className="font-bold tracking-wider text-sm">TEAM CONFIGURATION</span>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase text-green-600 font-bold tracking-wider ml-1">Team Name</label>
            <div className="relative group">
              <input
                required
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="Enter team alias..."
                className="w-full bg-black/50 border border-green-800 focus:border-green-400 text-green-300 px-3 py-2 text-sm outline-none transition-all placeholder:text-green-900/50"
              />
              <div className="absolute inset-0 border border-green-500/0 group-focus-within:border-green-500/20 pointer-events-none shadow-[0_0_10px_rgba(0,255,0,0)] group-focus-within:shadow-[0_0_10px_rgba(0,255,0,0.1)] transition-all" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase text-green-600 font-bold tracking-wider ml-1">Base Location</label>
            <div className="relative">
              <MapPin size={14} className="absolute left-3 top-2.5 text-green-700" />
              <input
                required
                list="locations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Select or type..."
                className="w-full bg-black/50 border border-green-800 focus:border-green-400 text-green-300 pl-9 pr-3 py-2 text-sm outline-none transition-all placeholder:text-green-900/50"
              />
              <datalist id="locations">
                <option value="HQ - Server Room 1" />
                <option value="HQ - Lab 42" />
                <option value="Branch - Sector 7" />
                <option value="Remote Node" />
              </datalist>
            </div>
          </div>
        </div>
      </div>

      {/* Members */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-green-400 border-b border-green-800 pb-1 mb-3">
          <div className="flex items-center gap-2">
            <Users size={16} />
            <span className="font-bold tracking-wider text-sm">UNIT MEMBERS ({members.length}/7)</span>
          </div>
          {members.length < 7 && (
            <button
              type="button"
              onClick={addMember}
              className="text-[10px] flex items-center gap-1 bg-green-900/20 hover:bg-green-800 px-2 py-1 rounded border border-green-800 text-green-400 transition-all hover:box-glow"
            >
              <Plus size={10} /> ADD_UNIT
            </button>
          )}
        </div>

        <div className="space-y-3 max-h-[40vh] overflow-y-auto custom-scrollbar pr-2">
          {members.map((member, index) => (
            <div key={index} className="flex gap-2 items-start group relative animate-in fade-in slide-in-from-left-4 duration-300">
              <span className="text-xs font-mono text-green-800 mt-2.5 w-6">0{index + 1}</span>
              
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="relative">
                  <User size={14} className="absolute left-3 top-2.5 text-green-800 group-focus-within:text-green-600 transition-colors" />
                  <input
                    required
                    type="text"
                    value={member.name}
                    onChange={(e) => updateMember(index, 'name', e.target.value)}
                    placeholder="Operator Name"
                    className="w-full bg-green-900/5 border border-green-800/50 focus:border-green-500 text-green-300 pl-9 pr-3 py-2 text-sm outline-none transition-all placeholder:text-green-900/50"
                  />
                </div>
                <input
                  required
                  type="email"
                  value={member.email}
                  onChange={(e) => updateMember(index, 'email', e.target.value)}
                  placeholder="name@aesl.in"
                  className={`w-full bg-green-900/5 border focus:border-green-500 text-green-300 px-3 py-2 text-sm outline-none transition-all placeholder:text-green-900/50 ${
                    error && !member.email.toLowerCase().endsWith('@aesl.in') 
                      ? 'border-red-500/50 bg-red-900/10' 
                      : 'border-green-800/50'
                  }`}
                />
              </div>

              {members.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeMember(index)}
                  className="p-2 text-green-900 hover:text-red-500 hover:bg-red-900/10 transition-colors rounded"
                  title="Remove Unit"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-900/20 border border-red-500/50 text-red-400 text-xs font-bold animate-pulse">
          <AlertTriangle size={14} />
          <span>{error}</span>
        </div>
      )}

      <div className="pt-4 border-t border-green-800">
        <button
          type="submit"
          disabled={isSubmitting}
          style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
          className="w-full relative group overflow-hidden bg-green-700 text-black font-bold py-3 px-6 transition-all hover:bg-green-500 hover:shadow-[0_0_20px_rgba(0,255,0,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none" />
          <div className="flex items-center justify-center gap-2">
            {isSubmitting ? (
              <>
                <span className="animate-spin">⟳</span>
                <span>UPLOADING DATA...</span>
              </>
            ) : (
              <>
                <span>[ INITIATE REGISTRATION ]</span>
              </>
            )}
          </div>
        </button>
      </div>

    </form>
  );
};

export default RegistrationForm;