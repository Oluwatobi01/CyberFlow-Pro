import React, { useState } from 'react';

interface LogSymptomsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LogSymptomsModal: React.FC<LogSymptomsModalProps> = ({ isOpen, onClose }) => {
  const [mood, setMood] = useState<string | null>(null);
  const [flow, setFlow] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const moods = [
    { emoji: '😫', label: 'Drained', id: 'drained' },
    { emoji: '🤬', label: 'Spicy', id: 'angry' },
    { emoji: '😐', label: 'Meh', id: 'neutral' },
    { emoji: '✨', label: 'Glowing', id: 'happy' },
    { emoji: '🔥', label: 'Unstoppable', id: 'energetic' },
  ];

  const flows = [
    { label: 'None', level: 0 },
    { label: 'Spotting', level: 1 },
    { label: 'Light', level: 2 },
    { label: 'Medium', level: 3 },
    { label: 'Heavy', level: 4 },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-white dark:bg-[#1a0b16] w-full max-w-lg rounded-3xl border border-primary/30 shadow-[0_0_50px_rgba(236,19,200,0.15)] overflow-hidden relative flex flex-col max-h-[90vh]" 
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gradient-to-r from-transparent via-primary/5 to-transparent">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display tracking-tight">DAILY VIBE CHECK</h2>
            <p className="text-xs font-bold text-primary uppercase tracking-widest">Oct 12 · Cycle Day 12</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-white">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
          
          {/* Mood Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-500 dark:text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">face</span> Current Mood
            </h3>
            <div className="flex justify-between gap-2">
              {moods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMood(m.id)}
                  className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 border ${
                    mood === m.id 
                      ? 'bg-primary/10 border-primary scale-110 shadow-neon' 
                      : 'bg-gray-50 dark:bg-white/5 border-transparent hover:bg-gray-100 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="text-3xl filter drop-shadow-md">{m.emoji}</span>
                  <span className={`text-[10px] font-bold uppercase ${mood === m.id ? 'text-primary' : 'text-slate-500 dark:text-gray-400'}`}>{m.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Flow Section */}
          <section>
             <h3 className="text-sm font-bold text-slate-500 dark:text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">water_drop</span> Flow Check
            </h3>
            <div className="relative h-12 bg-gray-100 dark:bg-white/5 rounded-full p-1 flex items-center">
              {flows.map((f) => (
                <button
                  key={f.label}
                  onClick={() => setFlow(f.label)}
                  className={`flex-1 h-full rounded-full text-xs font-bold transition-all duration-300 z-10 ${
                    flow === f.label 
                      ? 'text-white shadow-lg' 
                      : 'text-slate-500 dark:text-gray-400 hover:text-primary'
                  }`}
                >
                  {f.label}
                </button>
              ))}
              {/* Active Background Pill */}
              <div 
                className="absolute top-1 bottom-1 bg-primary rounded-full transition-all duration-300 shadow-neon"
                style={{
                  width: `${100 / flows.length}%`,
                  left: flow ? `${(flows.findIndex(fl => fl.label === flow) * (100 / flows.length))}%` : '0%',
                  opacity: flow ? 1 : 0
                }}
              />
            </div>
          </section>

          {/* Symptoms Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-500 dark:text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">stethoscope</span> Body Talk
            </h3>
            <div className="flex flex-wrap gap-3">
              {['Cramps', 'Headache', 'Bloating', 'Acne', 'Cravings', 'Back Pain', 'Insomnia', 'Tender Breasts'].map((symptom) => (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                    selectedSymptoms.includes(symptom)
                      ? 'bg-accent-green/10 border-accent-green text-accent-green shadow-[0_0_10px_rgba(11,218,129,0.2)]'
                      : 'bg-gray-50 dark:bg-white/5 border-transparent text-slate-600 dark:text-gray-300 hover:border-gray-300 dark:hover:border-white/20'
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </section>

          {/* Notes */}
          <section>
            <h3 className="text-sm font-bold text-slate-500 dark:text-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">edit_note</span> Notes
            </h3>
            <textarea 
              className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-slate-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none h-24"
              placeholder="Spill the tea..."
            ></textarea>
          </section>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-white dark:bg-[#1a0b16]">
          <button 
            onClick={onClose}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-dark to-primary hover:from-primary hover:to-primary-dark text-white font-bold text-lg shadow-neon transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">save</span>
            Log to Grid
          </button>
        </div>

      </div>
    </div>
  );
};

export default LogSymptomsModal;