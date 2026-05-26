import { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Undo, 
  Link2, 
  Printer, 
  Search, 
  Sparkles, 
  Check, 
  X,
  AlertCircle, 
  CheckCircle2, 
  Shuffle,
  ChevronRight,
  Sparkle
} from 'lucide-react';
import { MonthSchedule, IssueType, IssueStatus, BrainstormIdea, CalendarConfig } from './types';
import { INITIAL_MONTHS, DEFAULT_BRAINSTORM_IDEAS, INSPIRATIONAL_QUOTES } from './initialData';
import { YFCLogo } from './components/YFCLogo';
import logoImage from './The.png';

// Helper function to resolve months into bold 2-digit index numbers
const getMonthNumberStr = (monthName: string): string => {
  const m = monthName.toLowerCase();
  if (m.includes('jan')) return '01';
  if (m.includes('feb')) return '02';
  if (m.includes('mar')) return '03';
  if (m.includes('apr')) return '04';
  if (m.includes('may')) return '05';
  if (m.includes('jun')) return '06';
  if (m.includes('jul')) return '07';
  if (m.includes('aug')) return '08';
  if (m.includes('sep')) return '09';
  if (m.includes('oct')) return '10';
  if (m.includes('nov')) return '11';
  if (m.includes('dec')) return '12';
  return '00';
};

export default function App() {
  // ─── STATE MANAGEMENT ───
  const [months, setMonths] = useState<MonthSchedule[]>(() => {
    const saved = localStorage.getItem('yfc_months_v3');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some(m => m.id === 'meeting-may-28')) {
          return parsed;
        }
      } catch (e) { console.error(e); }
    }
    return INITIAL_MONTHS;
  });

  const [config, setConfig] = useState<CalendarConfig>(() => {
    const saved = localStorage.getItem('yfc_config');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return {
      storyLink: 'https://forms.gle/AmericasStorySubmission2026',
      notesForMayra: 'Hi Mayra,\n\nHere is our updated Editorial Calendar for the remaining months of 2026! July focuses heavily on summer camps campaigns; September captures back-to-school highlights; November showcases donor thanksgiving; and December closes with our Christmas reflection.\n\nLet me know if these dates work for your pipeline!',
      showInspirations: true
    };
  });

  // Action states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<IssueType | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<IssueStatus | 'all'>('all');
  
  // Custom states for editing/creating left side cards
  const [editingMonthId, setEditingMonthId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<MonthSchedule>>({});
  
  // Right side real-time newsletter templates preview states
  const [activePreviewMonthId, setActivePreviewMonthId] = useState<string>('month-july-2026');
  const [rightPanelTab, setRightPanelTab] = useState<'preview' | 'edit-newsletter' | 'code'>('preview');
  const [copiedCodeText, setCopiedCodeText] = useState(false);

  // Random inspirational quote index
  const [quoteIndex, setQuoteIndex] = useState(0);
  
  // Checking list items & direct inline tasks input
  const [newTaskTexts, setNewTaskTexts] = useState<{ [key: string]: string }>({});

  // Show customized creator panel message
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [printMode, setPrintMode] = useState(false);

  // ─── PERSISTENCE EFFECTS ───
  useEffect(() => {
    localStorage.setItem('yfc_months_v3', JSON.stringify(months));
  }, [months]);

  useEffect(() => {
    localStorage.setItem('yfc_config', JSON.stringify(config));
  }, [config]);

  // Nested newsletter updates helpers
  const updateNewsletterField = (monthId: string, fieldName: keyof MonthSchedule, value: any) => {
    setMonths(prev => prev.map(m => {
      if (m.id === monthId) {
        return { ...m, [fieldName]: value };
      }
      return m;
    }));
  };

  const updateCelebration = (monthId: string, index: number, value: string) => {
    setMonths(prev => prev.map(m => {
      if (m.id === monthId) {
        const newWins = [...(m.celebrations || ['', '', ''])];
        newWins[index] = value;
        return { ...m, celebrations: newWins };
      }
      return m;
    }));
  };

  // Handle local print action safely
  const triggerPrint = () => {
    setPrintMode(true);
    setTimeout(() => {
      window.print();
    }, 300);
  };

  // Switch back print mode if focus returns
  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintMode(false);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  // ─── HANDLERS & ACTIONS ───
  


  // Cycle inspirational tips
  const rotateQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length);
  };

  // Copy Submit story form link
  const handleCopyLink = () => {
    navigator.clipboard.writeText(config.storyLink).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }).catch(err => {
      console.error('Clipboard copy error', err);
    });
  };

  // Checkbox interactive toggle
  const toggleTaskStatus = (monthId: string, taskId: string) => {
    setMonths(prev => prev.map(m => {
      if (m.id === monthId) {
        return {
          ...m,
          tasks: m.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
        };
      }
      return m;
    }));
  };

  // Delete task 
  const handleDeleteTask = (monthId: string, taskId: string) => {
    setMonths(prev => prev.map(m => {
      if (m.id === monthId) {
        return {
          ...m,
          tasks: m.tasks.filter(t => t.id !== taskId)
        };
      }
      return m;
    }));
  };

  // Add task to month checklist directly from dashboard
  const handleAddTask = (monthId: string) => {
    const textState = newTaskTexts[monthId] || '';
    if (!textState.trim()) return;

    setMonths(prev => prev.map(m => {
      if (m.id === monthId) {
        return {
          ...m,
          tasks: [
            ...m.tasks,
            { id: `t-custom-${Date.now()}`, text: textState.trim(), completed: false }
          ]
        };
      }
      return m;
    }));

    setNewTaskTexts(prev => ({ ...prev, [monthId]: '' }));
  };

  // Card edit mode toggle
  const startEditingMonth = (m: MonthSchedule) => {
    setEditingMonthId(m.id);
    setEditFormData({ ...m });
  };

  // Save changes block
  const saveMonthEdits = (id: string) => {
    setMonths(prev => prev.map(m => m.id === id ? { ...m, ...editFormData } as MonthSchedule : m));
    setEditingMonthId(null);
  };

  // Delete button
  const handleDeleteMonth = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove ${name} from your calendar schedule?`)) {
      setMonths(prev => prev.filter(m => m.id !== id));
    }
  };



  // ─── FILTER CALCULATIONS ───
  const filteredMonths = months.filter(m => {
    const matchesSearch = 
      m.monthName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.contentFocus.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.issueEdition.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesType = selectedType === 'all' || m.issueType === selectedType;
    const matchesStatus = selectedStatus === 'all' || m.status === selectedStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Action metrics
  const totalTasksCount = months.reduce((acc, m) => acc + m.tasks.length, 0);
  const completedTasksCount = months.reduce((acc, m) => acc + m.tasks.filter(t => t.completed).length, 0);
  const scheduledCount = months.filter(m => m.issueType !== 'none').length;
  const gapCount = months.filter(m => m.issueType === 'none').length;

  return (
    <div id="app-root" className={`min-h-screen bg-[#F4F4F2] text-[#111111] font-sans selection:bg-[#008CA5] selection:text-white transition-all duration-300 ${printMode ? 'p-0 bg-white' : 'pb-16'}`}>
      
      {/* ─── CREATOR CONSOLE BAR (NO PRINT / ABSOLUTE TOP) ─── */}
      {!printMode && (
        <div className="bg-[#0A0A0A] text-neutral-400 text-[10px] py-1.5 px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 z-50 border-b border-neutral-800 font-mono no-print">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#008CA5] animate-ping"></span>
            <span className="text-white tracking-widest font-bold">YFC CREATIVE WORKSPACE</span>
            <span className="text-neutral-700">|</span>
            <span className="text-[#008CA5] tracking-wider font-black">Americas Editorial Directory Mode</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 animate-pulse"></span>
            <span className="text-[9px] text-neutral-350">Browser Sandbox Mode: edits are cached locally for PDF printing. No remote server database connection is active.</span>
          </div>
        </div>
      )}

      {/* ─── THE NEW BOLD TYPOGRAPHY HEADER SECTION (MATCHES DESIGN HTML) ─── */}
      <header className={`flex flex-col md:flex-row justify-between items-start md:items-end px-6 sm:px-10 pt-8 pb-6 transition-all duration-300 ${printMode ? 'text-black bg-white border-b-2 border-neutral-950 px-6' : 'bg-[#0A0A0A] text-white shadow-lg'}`}>
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Official YFC Logo Badge with modern cropped design and clean border radius */}
          <div className={`w-14 h-14 sm:w-20 sm:h-20 flex-shrink-0 ${printMode ? 'bg-white' : ''} rounded-xl overflow-hidden transition-all duration-300 flex items-center justify-center p-0`}>
            <img 
              src={logoImage} 
              alt="YFC Americas Logo" 
              className="w-full h-full object-cover select-none rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className={`text-[10px] font-bold tracking-[0.3em] uppercase mb-1 sm:mb-2 ${printMode ? 'text-[#008CA5]' : 'text-[#008CA5]'}`}>
              YFC Americas Communications
            </span>
            <h1 className="text-[36px] sm:text-[52px] md:text-[68px] lg:text-[80px] leading-[0.85] font-black tracking-tighter uppercase font-display">
              Editorial <span className="text-[#008CA5]">Calendar</span>
            </h1>
          </div>
        </div>
        <div className="flex flex-col mt-4 md:mt-0 items-start md:items-end pb-2 font-mono">
          <div className="text-[13px] sm:text-[14px] font-bold tracking-widest uppercase opacity-60">
            June — December
          </div>
          <div className="text-3xl sm:text-[42px] font-black leading-none text-[#008CA5] mt-1 md:mt-0">
            2026
          </div>
        </div>
      </header>

      {/* ─── LEGEND BAR BAR (MATCHES THE BRAND BLUE/TEAL SPECIFIED IN THEME) ─── */}
      <section className={`transition-all duration-300 ${printMode ? 'bg-white py-4 px-6 border-b' : 'bg-[#008CA5] text-white py-3 px-6 sm:px-10 shadow-md flex justify-between items-center'}`}>
        <div className="w-full max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 sm:gap-12 text-[10px] font-mono font-bold uppercase tracking-widest">
            <span className={printMode ? 'text-neutral-950 font-black' : 'text-neutral-900/60'}>LEGEND</span>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border ${printMode ? 'bg-teal-brand-dark border-neutral-400' : 'bg-white border-transparent'}`}></div>
              <span className={printMode ? 'text-neutral-800' : 'text-white'}>The Thread</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border bg-[#0A0A0A] border-transparent`}></div>
              <span className={printMode ? 'text-neutral-800' : 'text-white'}>Word of the Month</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border bg-[#FFD700] border-transparent`}></div>
              <span className={printMode ? 'text-neutral-800' : 'text-white'}>Submission Deadline</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border bg-neutral-400/40 border-transparent`}></div>
              <span className={printMode ? 'text-neutral-500 font-medium' : 'text-white/60'}>Gap Month</span>
            </div>
          </div>

          {!printMode && (
            <div className="flex items-center gap-2 no-style">
              <button 
                onClick={triggerPrint} 
                className="bg-[#0A0A0A] hover:bg-neutral-900 text-white text-[11px] font-bold font-mono uppercase tracking-wider py-1.5 px-3.5 rounded flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer size={13} />
                <span>Print / Save PDF</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── MAIN CONTENT CONTAINER ─── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-8">
        
        {/* Workspace Editorial Guide Bar */}
        {!printMode && showWelcomeGuide && (
          <div className="mb-8 p-6 bg-[#E0F4F7] border-2 border-[#008CA5] rounded-xl relative shadow-sm transition-all duration-300">
            <button 
              onClick={() => setShowWelcomeGuide(false)}
              className="absolute top-4 right-4 text-[#006D80] hover:text-[#0A0A0A] transition-colors p-1 rounded-full cursor-pointer"
              title="Close Guide"
            >
              <X size={15} />
            </button>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-white/80 border border-[#008CA5] text-[#008CA5] rounded-xl shadow-xs">
                <Sparkles size={18} className="animate-pulse" />
              </div>
              <div>
                <h4 className="font-mono font-bold text-[#0A0A0A] text-xs uppercase tracking-wider">
                  EDITORIAL OPERATIONS GUIDE
                </h4>
                <p className="text-neutral-800 text-xs sm:text-sm mt-1.5 max-w-4xl leading-relaxed">
                  Welcome to the official <strong>YFC Americas Editorial Workspace</strong>. This central pipeline helps track our communication deadlines, organize spontaneous text ideas in the <strong>Idea Sandbox</strong> on the right, compile specific checklist steps for each publication Month, and print or export clean PDF directories directly to Mayra and external team partners.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="text-[9px] font-mono bg-white text-[#006D80] border border-[#008CA5]/45 px-2.5 py-0.5 rounded font-bold uppercase shadow-2xs">Integrated Schedulers</span>
                  <span className="text-[9px] font-mono bg-white text-[#006D80] border border-[#008CA5]/45 px-2.5 py-0.5 rounded font-bold uppercase shadow-2xs">Frictionless Pipelines</span>
                  <span className="text-[9px] font-mono bg-white text-[#006D80] border border-[#008CA5]/45 px-2.5 py-0.5 rounded font-bold uppercase shadow-2xs">PDF Print Ready</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* METRICS STATS SUMMARY CONTROLS */}
        {!printMode && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white border-2 border-[#111111] p-4 flex flex-col justify-between shadow-[4px_4px_0px_0px_#111111]">
              <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Planned Issues</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-3xl font-black text-neutral-900 font-display">{scheduledCount}</span>
                <span className="text-[10px] font-mono bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-bold">{gapCount} Gaps</span>
              </div>
            </div>
            
            <div className="bg-white border-2 border-[#111111] p-4 flex flex-col justify-between shadow-[4px_4px_0px_0px_#111111]">
              <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Checklist Pipeline Progress</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-3xl font-black text-neutral-900 font-display">
                  {completedTasksCount}<span className="text-neutral-300">/</span>{totalTasksCount}
                </span>
                <span className="text-[10px] font-mono bg-[#E0F4F7] text-[#006D80] px-2 py-0.5 rounded font-black">
                  {totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0}% DONE
                </span>
              </div>
            </div>

            <div className="bg-white border-2 border-[#111111] p-4 flex flex-col justify-between shadow-[4px_4px_0px_0px_#111111]">
              <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Upcoming Stories Cutoff</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-md sm:text-lg font-black text-emerald-850 uppercase tracking-tight">Aug 14</span>
                <span className="text-[8px] sm:text-[9px] font-mono bg-emerald-100 text-emerald-850 px-2 py-0.5 rounded border border-emerald-400 font-black">STORIES</span>
              </div>
            </div>

            <div className="bg-white border-2 border-[#111111] p-4 flex flex-col justify-between shadow-[4px_4px_0px_0px_#111111]">
              <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-wider">Story Gather Registry Link</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[11px] font-mono text-neutral-500 truncate max-w-[130px]">{config.storyLink}</span>
                <button 
                  onClick={handleCopyLink}
                  className="p-1 hover:bg-neutral-100 rounded text-neutral-600 hover:text-black cursor-pointer transition-colors"
                  title="Copy form target URL"
                >
                  {copiedLink ? <Check size={14} className="text-emerald-600 font-bold" /> : <Link2 size={14} />}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DENSITY GRID WORKSPACE: LEFT LIST AND RIGHT BAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
          
          {/* LEFT: MONTH SCHEDULE LIST AND SELECTION (7-COL) */}
          <section className="lg:col-span-7 space-y-6">
            
            {/* SEARCH AND INTEGRATIONS */}
            {!printMode && (
              <div className="bg-white border-2 border-[#111111] p-5 shadow-[4px_4px_0px_0px_#111111] space-y-4 no-print">
                <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                  {/* Search box directly */}
                  <div className="relative flex-1">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input 
                      type="text"
                      placeholder="Type details to filter calendar focal points..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border-2 border-[#111111] rounded text-xs focus:outline-none placeholder-gray-500 font-sans"
                    />
                    {searchTerm && (
                      <button 
                        onClick={() => setSearchTerm('')} 
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-400 hover:text-black cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  
                  {/* Reset plan button */}
                  <button
                    onClick={() => {
                      if (window.confirm("Would you like to reset all schedule dates and milestones back to the official 2026 Editorial Timeline plan? This will clear active drafts and reload standard dates.")) {
                        setMonths(INITIAL_MONTHS);
                        setActivePreviewMonthId('month-july-2026');
                      }
                    }}
                    className="bg-[#0A0A0A] hover:bg-[#008CA5] border-2 border-[#111111] text-white text-[10px] font-mono font-black uppercase tracking-wider px-3.5 py-2 rounded shadow-[2px_2px_0px_0px_#111111] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    title="Reload clean standard workflow plan"
                  >
                    🔄 Reset Timeline
                  </button>
                </div>

                {/* Filter categories */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 text-xs items-center">
                  <span className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest mr-2">Issue Type Category:</span>
                  <button 
                    onClick={() => setSelectedType('all')}
                    className={`px-3 py-1 rounded font-mono font-bold text-[10px] uppercase transition-all tracking-wider cursor-pointer ${selectedType === 'all' ? 'bg-[#0A0A0A] text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
                  >
                    All Types
                  </button>
                  <button 
                    onClick={() => setSelectedType('thread')}
                    className={`px-3 py-1 rounded font-mono font-bold text-[10px] uppercase transition-all tracking-wider inline-flex items-center gap-1.5 cursor-pointer ${selectedType === 'thread' ? 'bg-[#008CA5] text-white' : 'bg-[#E0F4F7] text-[#006D80] hover:brightness-95'}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    The Thread Edition
                  </button>
                  <button 
                    onClick={() => setSelectedType('word')}
                    className={`px-3 py-1 rounded font-mono font-bold text-[10px] uppercase transition-all tracking-wider inline-flex items-center gap-1.5 cursor-pointer ${selectedType === 'word' ? 'bg-[#0A0A0A] text-white' : 'bg-neutral-200 text-neutral-800 hover:bg-neutral-300'}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    Word of Month
                  </button>
                  <button 
                    onClick={() => setSelectedType('stories')}
                    className={`px-3 py-1 rounded font-mono font-bold text-[10px] uppercase transition-all tracking-wider inline-flex items-center gap-1.5 cursor-pointer ${selectedType === 'stories' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:brightness-95'}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    Stories Gathering
                  </button>
                  <button 
                    onClick={() => setSelectedType('meeting')}
                    className={`px-3 py-1 rounded font-mono font-bold text-[10px] uppercase transition-all tracking-wider inline-flex items-center gap-1.5 cursor-pointer ${selectedType === 'meeting' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-800 hover:brightness-95'}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    Team Meetings
                  </button>
                  <button 
                    onClick={() => setSelectedType('none')}
                    className={`px-3 py-1 rounded font-mono font-bold text-[10px] uppercase transition-all tracking-wider cursor-pointer ${selectedType === 'none' ? 'bg-neutral-400 text-white' : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200'}`}
                  >
                    Others / Gaps
                  </button>
                </div>

                {/* Filter tags level statuses */}
                <div className="flex flex-wrap gap-2 text-xs items-center">
                  <span className="font-mono text-[9px] text-gray-500 font-bold uppercase tracking-widest mr-2">Workflow Status:</span>
                  {(['all', 'planning', 'upcoming', 'in-progress', 'review', 'scheduled', 'published'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => setSelectedStatus(st)}
                      className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer border-2 ${
                        selectedStatus === st 
                          ? 'bg-[#008CA5] border-[#111111] text-white' 
                          : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400'
                      }`}
                    >
                      {st === 'all' ? 'All Status' : st.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* LIVE DATA GRID BLOCK (HIGH TYPOGRAPHY DESIGN RENDERS EXTRA LARGE INDEX NUMBERS) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2 mb-4 font-mono">
                <span className="text-xs font-black uppercase text-[#008CA5] tracking-[0.2em]">
                  // Creative Editorial Listing Grid
                </span>
                <span className="text-[11px] font-bold text-gray-500">
                  Showing {filteredMonths.length} Active Records
                </span>
              </div>

              {/* EMPTY STATES CASE */}
              {filteredMonths.length === 0 && (
                <div className="bg-white border-2 border-dashed border-neutral-300 rounded text-center py-12 px-6 shadow-sm no-print">
                  <AlertCircle size={28} className="mx-auto text-neutral-300 mb-3" />
                  <h3 className="font-bold text-neutral-800 text-xs font-mono uppercase tracking-wider">No Matches Filtered</h3>
                  <p className="text-neutral-500 text-xs mt-1 max-w-sm mx-auto">
                    Try adjusting your theme filters, clearing your search query, or restore defaults.
                  </p>
                  <button 
                    onClick={() => { setSearchTerm(''); setSelectedType('all'); setSelectedStatus('all'); }} 
                    className="mt-4 px-4 py-1.5 bg-[#008CA5] hover:bg-[#006D80] text-white text-xs font-mono font-black uppercase rounded cursor-pointer"
                  >
                    Reset Grid filters
                  </button>
                </div>
              )}

              {/* MONTH ELEMENT LOOP CARDS */}
              <div className="space-y-5">
                {filteredMonths.map((m) => {
                  const isEditing = editingMonthId === m.id;
                  const isGap = m.issueType === 'none';
                  const isSelected = activePreviewMonthId === m.id;

                  return (
                    <article 
                      key={m.id}
                      className={`bg-white border-2 border-[#111111] transition-all duration-200 overflow-hidden print-break-inside-avoid ${
                        isGap 
                          ? 'opacity-85 shadow-[2px_2px_0px_0px_#111111]' 
                          : isSelected 
                            ? 'shadow-[8px_8px_0px_0px_#008CA5] border-[#008CA5] ring-4 ring-[#008CA5]/10 bg-[#FAFDFE]' 
                            : 'shadow-[6px_6px_0px_0px_#111111] hover:shadow-[8px_8px_0px_0px_#008CA5] hover:border-[#008CA5] cursor-pointer'
                      }`}
                      onClick={() => {
                        if (!isGap && !isEditing) {
                          setActivePreviewMonthId(m.id);
                        }
                      }}
                    >
                      
                      {/* GORGEOUS CARD BANNER HEADER (BOLD BRAND ACCENT STYLE) */}
                      <div className={`p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-[#111111] ${
                        isGap ? 'bg-neutral-100' : 'bg-white'
                      }`}>
                        
                        {/* LEFT: MONTH METADATA AND BIG NUMBERS COEXISTING */}
                        <div className="flex items-center gap-4 relative">
                          {/* Super high contrast giant index identifier style */}
                          <div className="font-display font-black text-3xl sm:text-4xl italic tracking-tighter text-[#111111]/15 leading-none select-none">
                            {getMonthNumberStr(m.monthName)}
                          </div>

                          <div className={`w-12 h-12 rounded flex flex-col items-center justify-center text-center leading-none ${
                            isGap 
                              ? 'bg-neutral-200 text-neutral-600' 
                              : m.issueType === 'stories'
                                ? 'bg-emerald-600 text-white font-bold'
                                : m.issueType === 'meeting'
                                  ? 'bg-indigo-600 text-white font-bold'
                                  : m.issueType === 'thread' 
                                    ? 'bg-[#008CA5] text-white font-bold' 
                                    : 'bg-[#0A0A0A] text-white font-bold'
                          }`}>
                            {(() => {
                              const parts = m.monthName.split(' ');
                              if (parts.length > 1) {
                                return (
                                  <div className="flex flex-col items-center leading-none">
                                    <span className="text-[9px] font-extrabold uppercase tracking-wide opacity-85">{parts[0]}</span>
                                    <span className="text-sm font-black tracking-tight">{parts[1]}</span>
                                  </div>
                                );
                              }
                              return (
                                <div className="flex flex-col items-center leading-none">
                                  <span className="text-xs font-black uppercase tracking-tighter">{m.monthName}</span>
                                  <span className="text-[8px] font-mono mt-0.5 opacity-80">{m.year}</span>
                                </div>
                              );
                            })()}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              {isGap ? (
                                <span className="inline-block bg-[#F4F4F2] text-neutral-500 font-mono text-[8px] font-black uppercase tracking-wider py-0.5 px-2.5 border border-neutral-300">
                                  Gap Period
                                </span>
                              ) : m.issueType === 'stories' ? (
                                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 font-mono text-[8px] font-black uppercase tracking-wider py-0.5 px-2.5 rounded border border-emerald-500/25">
                                  📢 Stories Gathering
                                </span>
                              ) : m.issueType === 'meeting' ? (
                                <span className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-800 font-mono text-[8px] font-black uppercase tracking-wider py-0.5 px-3 rounded border border-indigo-500/25">
                                  📅 Sync / Meeting
                                </span>
                              ) : m.issueType === 'thread' ? (
                                <span className="inline-flex items-center gap-1 bg-[#E0F4F7] text-[#006D80] font-mono text-[8px] font-black uppercase tracking-wider py-0.5 px-2 rounded border border-[#008CA5]/25">
                                  The Thread Issue
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 bg-[#0A0A0A] text-white font-mono text-[8px] font-black uppercase tracking-wider py-0.5 px-2 rounded">
                                  Word of Month Issue
                                </span>
                              )}

                              {/* Target Production Status Pill */}
                              {!isGap && (
                                <span className={`text-[8px] font-mono font-black uppercase tracking-wider py-0.5 px-2 rounded border-2 border-[#111111] ${
                                  m.status === 'planning' ? 'bg-[#FFD700] text-[#0A0A0A]' :
                                  m.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                                  m.status === 'in-progress' ? 'bg-purple-100 text-purple-800' :
                                  m.status === 'review' ? 'bg-pink-100 text-pink-800' :
                                  m.status === 'scheduled' ? 'bg-[#E0F4F7] text-teal-900' :
                                  m.status === 'published' ? 'bg-[#0A0A0A] text-[#FFD700]' : 'bg-neutral-200 text-neutral-600'
                                }`}>
                                  {m.status}
                                </span>
                              )}

                              {/* Active editor indicator */}
                              {isSelected && !isGap && (
                                <span className="inline-flex items-center gap-1 bg-[#008CA5] text-white font-mono text-[8px] font-black uppercase tracking-wider py-0.5 px-2 rounded animate-pulse">
                                  ● Preview Active
                                </span>
                              )}
                            </div>

                            <h3 className="font-display font-black text-[#111111] text-sm tracking-tight uppercase mt-0.5">
                              {m.issueEdition}
                            </h3>

                            {m.sendDate !== '—' && (
                              <div className={`mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                                m.issueType === 'stories' 
                                  ? 'text-emerald-800 bg-emerald-50 border-emerald-500/25' 
                                  : m.issueType === 'meeting'
                                    ? 'text-indigo-800 bg-indigo-50 border-indigo-500/25'
                                    : 'text-[#008CA5] bg-[#E0F4F7] border-[#008CA5]/25'
                              }`}>
                                <span>
                                  {m.issueType === 'stories' ? 'Gathering & Deadline: ' : m.issueType === 'meeting' ? 'Meeting Session: ' : m.issueType === 'word' ? 'Devotional Release: ' : 'Launch Send: '}
                                  <strong className={`${m.issueType === 'stories' ? 'text-emerald-700' : m.issueType === 'meeting' ? 'text-indigo-700' : 'text-[#006E82]'} font-black`}>{m.sendDate}</strong>
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* RIGHT: CARD WORKFLOW BUTTONS */}
                        {!printMode && (
                          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100 no-print">
                            {isEditing ? (
                              <button 
                                onClick={() => saveMonthEdits(m.id)}
                                className="bg-[#008CA5] hover:bg-[#006D80] border-2 border-[#111111] text-white text-[9px] uppercase font-mono tracking-widest py-1 px-2.5 shadow-[1px_1px_0px_#111111] flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Save size={11} />
                                <span>Save Changes</span>
                              </button>
                            ) : (
                              <button 
                                onClick={() => startEditingMonth(m)}
                                className="text-neutral-500 hover:text-neutral-950 font-mono text-[9px] uppercase tracking-wider py-1 px-2 rounded hover:bg-neutral-100 flex items-center gap-1.5 transition-all cursor-pointer"
                              >
                                <Edit3 size={11} />
                                <span>Quick Edit</span>
                              </button>
                            )}

                            {/* Enable custom months deletions safely */}
                            {m.id.startsWith('month-custom-') && (
                              <button 
                                onClick={() => handleDeleteMonth(m.id, m.monthName)}
                                className="text-red-600 hover:bg-red-50 hover:text-red-800 p-1 rounded transition-all cursor-pointer"
                                title="Delete custom month"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* MONTH FOCAL DETAILS CARD BODY */}
                      <div className="p-5 space-y-4 text-xs font-sans">
                        
                        {/* IN-EDIT BLOCKFORM FIELD */}
                        {isEditing ? (
                          <div className="bg-neutral-50 p-4 rounded border-2 border-[#111111] grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                            <div className="space-y-1 md:col-span-2">
                              <label className="text-[9px] text-[#008CA5] font-black uppercase tracking-wider">Edition Title / Description Description</label>
                              <input 
                                type="text"
                                value={editFormData.issueEdition || ''}
                                onChange={(e) => setEditFormData({ ...editFormData, issueEdition: e.target.value })}
                                className="w-full bg-white p-2 border-2 border-[#111111] rounded text-xs font-sans focus:outline-none"
                              />
                            </div>

                            <div className="space-y-1 md:col-span-2">
                              <label className="text-[9px] text-[#008CA5] font-black uppercase tracking-wider">Content Focus Theme • Focal Point Spotlights</label>
                              <textarea 
                                value={editFormData.contentFocus || ''}
                                onChange={(e) => setEditFormData({ ...editFormData, contentFocus: e.target.value })}
                                className="w-full bg-white p-2 border-2 border-[#111111] rounded text-xs font-sans focus:outline-none"
                                rows={2}
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[9px] text-[#008CA5] font-black uppercase tracking-wider">Publication Category Type</label>
                              <select 
                                value={editFormData.issueType || 'none'}
                                onChange={(e) => setEditFormData({ ...editFormData, issueType: e.target.value as IssueType })}
                                className="w-full bg-white p-1.5 border-2 border-[#111111] rounded text-xs focus:outline-none focus:ring-1 focus:ring-[#008CA5]"
                              >
                                <option value="thread">The Thread</option>
                                <option value="word">Word of the Month</option>
                                <option value="none">Gap Month</option>
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[9px] text-[#008CA5] font-black uppercase tracking-wider">Production pipeline Status</label>
                              <select 
                                value={editFormData.status || 'planning'}
                                onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value as IssueStatus })}
                                className="w-full bg-white p-1.5 border-2 border-[#111111] rounded text-xs focus:outline-none focus:ring-1 focus:ring-[#008CA5]"
                              >
                                <option value="planning">planning</option>
                                <option value="upcoming">upcoming</option>
                                <option value="in-progress">in-progress</option>
                                <option value="review">review</option>
                                <option value="scheduled">scheduled</option>
                                <option value="published">published</option>
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[9px] text-[#008CA5] font-black uppercase tracking-wider">Target Send Date text</label>
                              <input 
                                type="text"
                                value={editFormData.sendDate || ''}
                                onChange={(e) => setEditFormData({ ...editFormData, sendDate: e.target.value })}
                                className="w-full bg-white p-1.5 border-2 border-[#111111] rounded text-xs focus:outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[9px] text-[#008CA5] font-black uppercase tracking-wider">Stories from the Field Deadline</label>
                              <input 
                                type="text"
                                value={editFormData.submissionDeadline || ''}
                                onChange={(e) => setEditFormData({ ...editFormData, submissionDeadline: e.target.value })}
                                className="w-full bg-white p-1.5 border-2 border-[#111111] rounded text-xs focus:outline-none"
                              />
                            </div>

                            <div className="flex md:col-span-2 justify-end gap-2 pt-2 border-t border-gray-100">
                              <button 
                                onClick={() => setEditingMonthId(null)}
                                className="px-3 py-1 bg-neutral-200 text-neutral-800 rounded hover:bg-neutral-300 text-xs cursor-pointer font-bold duration-150"
                              >
                                Cancel
                              </button>
                              <button 
                                onClick={() => saveMonthEdits(m.id)}
                                className="px-3 py-1 bg-[#008CA5] text-white rounded hover:bg-[#006D80] text-xs cursor-pointer font-bold duration-150"
                              >
                                Done
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* STANDARD COMPACT REDERINGS READ ONLY */
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            <div className="space-y-1">
                              <span className="block font-mono text-[9px] uppercase font-bold text-[#008CA5] tracking-widest">
                                // Spotlight Focus Themes
                              </span>
                              <p className={`text-xs ${m.contentFocus.includes('No scheduled') || m.contentFocus.includes('Break for local') ? 'italic text-neutral-400' : 'text-[#111111] font-semibold'} leading-normal`}>
                                {m.contentFocus}
                              </p>
                            </div>

                            <div className="space-y-1">
                              <span className="block font-mono text-[9px] uppercase font-bold text-[#008CA5] tracking-widest">
                                // Target Send Date Forecast
                              </span>
                              <p className="text-xs text-[#111111] font-bold font-mono">
                                {m.sendDate}
                              </p>
                            </div>

                            {!isGap && (
                              <div className="space-y-1 md:col-span-2 pt-3 border-t border-gray-100 flex flex-wrap gap-x-12 gap-y-2">
                                <div>
                                  <span className="block font-mono text-[8px] uppercase font-bold text-neutral-400 tracking-wider mb-1">
                                    // Stories from the Field Deadline
                                  </span>
                                  {m.submissionDeadline.includes('HARD DEADLINE') ? (
                                    <div className="text-[10px] bg-[#FFF8E6] text-[#8A6800] px-3 py-1 rounded border border-[#FFD700] inline-flex items-center gap-1.5 font-bold tracking-tight shadow-sm">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-ping"></span>
                                      {m.submissionDeadline.toUpperCase()}
                                    </div>
                                  ) : (
                                    <span className="text-xs font-mono font-bold text-[#111111] bg-[#F4F4F2] border border-neutral-300 rounded-md py-1 px-2.5">
                                      {m.submissionDeadline}
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}

                          </div>
                        )}

                        {/* FLOW CHECKPLANNER INTEGRATION (MICRO-REWARDS MECHANISM) */}
                        {!isGap && (
                          <div className="pt-4 mt-2 border-t border-gray-100">
                            <span className="block font-mono text-[9px] uppercase font-black text-[#008CA5] tracking-widest mb-2">
                              // Story Gathering Checklist Stages
                            </span>

                            {/* Checkbox pipeline details rows */}
                            <div className="space-y-1.5">
                              {m.tasks && m.tasks.map(t => (
                                <div 
                                  key={t.id}
                                  className="flex items-center justify-between group py-1 px-2 rounded hover:bg-neutral-100/60 border border-transparent hover:border-neutral-200 transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                    <button 
                                      onClick={() => toggleTaskStatus(m.id, t.id)}
                                      className="text-neutral-400 hover:text-[#008CA5] transition-colors cursor-pointer flex-shrink-0"
                                      disabled={printMode}
                                    >
                                      {t.completed ? (
                                        <CheckCircle2 size={15} className="text-[#008CA5] fill-[#E0F4F7]" />
                                      ) : (
                                        <div className="w-[15px] h-[15px] rounded border-2 border-[#111111] hover:border-[#008CA5] bg-white"></div>
                                      )}
                                    </button>
                                    <span className={`text-[12px] font-sans truncate ${t.completed ? 'line-through text-neutral-400' : 'text-[#111111] font-semibold'}`}>
                                      {t.text}
                                    </span>
                                  </div>

                                  {!printMode && (
                                    <button 
                                      onClick={() => handleDeleteTask(m.id, t.id)}
                                      className="opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-red-500 p-0.5 rounded cursor-pointer transition-all"
                                      title="Delete step item"
                                    >
                                      <X size={12} />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Inline checklist item direct inputs updater */}
                            {!printMode && (
                              <div className="mt-3 flex gap-2 no-print">
                                <input 
                                  type="text"
                                  placeholder="Add specific action sub-task (e.g. Gather pictures)..."
                                  value={newTaskTexts[m.id] || ''}
                                  onChange={(e) => setNewTaskTexts({ ...newTaskTexts, [m.id]: e.target.value })}
                                  onKeyDown={(e) => e.key === 'Enter' && handleAddTask(m.id)}
                                  className="flex-1 min-w-0 bg-[#F4F4F2] px-3 py-1.5 border-2 border-[#111111] rounded text-[11px] placeholder-gray-500 focus:outline-none focus:bg-white"
                                />
                                <button
                                  onClick={() => handleAddTask(m.id)}
                                  className="bg-neutral-900 border-2 border-[#111111] text-white hover:bg-[#008CA5] font-mono px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                                >
                                  Add
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    </article>
                  );
                })}
              </div>

            </div>

          </section>

          {/* RIGHT: OPERATIONS & NEWSLETTER COMPILER COLUMN PANEL (5-COL) */}
          <aside className="lg:col-span-5 space-y-6 no-print print-break-inside-avoid">
            
            {/* WORKSPACE SELECTION STATUS BAR */}
            {(() => {
              const activeMonth = months.find(m => m.id === activePreviewMonthId) || months.find(m => m.issueType !== 'none') || months[0];
              const isGap = activeMonth.issueType === 'none';

              if (activeMonth.issueType === 'meeting') {
                return (
                  <div className="bg-[#FAF9FF] border-2 border-[#111111] p-6 rounded shadow-[4px_4px_0px_0px_#111111] space-y-4">
                    <span className="font-mono text-xs font-black uppercase text-indigo-600 tracking-[0.2em] block">// Intranet Joint Sync Focus</span>
                    <h3 className="font-display font-black text-sm text-[#111111] uppercase tracking-wider flex items-center gap-2">
                      <span className="text-indigo-600">📅</span> {activeMonth.issueEdition}
                    </h3>
                    <p className="text-neutral-600 text-xs leading-normal font-sans">
                      This is the designated regional meeting session on <strong className="text-[#111111]">{activeMonth.sendDate}</strong>.
                    </p>
                    <div className="p-4 bg-white border-2 border-[#111111] rounded space-y-3">
                      <span className="block font-mono text-[9px] font-black text-indigo-600 uppercase tracking-widest">// Meeting Milestones</span>
                      <ul className="text-xs text-neutral-600 space-y-2 font-mono">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                          <span>Session Time: <strong>11:30 AM EST</strong></span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                          <span>Topic focus: <strong>Intranet Rollout & Templates Demonstration</strong></span>
                        </li>
                      </ul>
                    </div>
                    <div className="p-3.5 bg-indigo-50 text-indigo-900 rounded border border-indigo-500/25 text-xs font-sans">
                      <strong>Meeting Guidance:</strong> Coordinate through Luis Mercado or Mayra to verify presentation materials. Use the checkmark tasks on the left card to complete sync milestones.
                    </div>
                  </div>
                );
              }

              if (activeMonth.issueType === 'stories') {
                return (
                  <div className="bg-[#FAFDFE] border-2 border-[#111111] p-6 rounded shadow-[4px_4px_0px_0px_#111111] space-y-4">
                    <span className="font-mono text-xs font-black uppercase text-emerald-600 tracking-[0.2em] block">// Stories from the Field Gathering Focus</span>
                    <h3 className="font-display font-black text-sm text-[#111111] uppercase tracking-wider flex items-center gap-2">
                      <span className="text-emerald-600">📢</span> {activeMonth.issueEdition}
                    </h3>
                    <p className="text-neutral-600 text-xs leading-normal font-sans">
                      This is the designated regional gathering session and content cutoff date on <strong className="text-[#111111]">{activeMonth.sendDate}</strong>.
                    </p>
                    <div className="p-4 bg-white border-2 border-[#111111] rounded space-y-3">
                      <span className="block font-mono text-[9px] font-black text-emerald-600 uppercase tracking-widest">// Regional Submission Milestones</span>
                      <ul className="text-xs text-neutral-600 space-y-2 font-mono">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                          <span>Chapter Leaders Cutoff: <strong>{activeMonth.sendDate}</strong></span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                          <span>Submission Target: <strong>{activeMonth.id.includes('august') ? 'September Issue (Edition 02)' : activeMonth.id.includes('october') ? 'November Issue (Edition 03)' : 'Christmas Issue (Edition 04)'}</strong></span>
                        </li>
                      </ul>
                    </div>
                    <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded border border-emerald-500/25 text-xs font-sans">
                      <strong>Submission Guidance:</strong> Collect high-quality testimonies, photos, and prayer requests from regional leaders, and submit them directly via the Story Gathering Form below!
                    </div>
                  </div>
                );
              }

              if (isGap) {
                return (
                  <div className="bg-neutral-100 border-2 border-[#111111] p-6 rounded shadow-[4px_4px_0px_0px_#111111] space-y-4">
                    <span className="font-mono text-xs font-black uppercase text-[#008CA5] tracking-[0.2em] block">// Campaign Companion Focus</span>
                    <h3 className="font-display font-black text-xs text-neutral-400 uppercase tracking-wider">Gap Period Selected</h3>
                    <p className="text-neutral-500 text-xs leading-normal font-sans">
                      "{activeMonth.monthName} {activeMonth.year}" is scheduled as a Gap period with no newsletter issue. 
                    </p>
                    <div className="p-3 bg-[#E0F4F7] text-[#006D80] rounded border border-[#008CA5]/25 text-xs font-sans">
                      <strong>Action:</strong> Click any active issue month on the left (such as June, July September, November, or December) to trigger the live newsletter preview!
                    </div>
                  </div>
                );
              }

              const htmlString = activeMonth.issueType === 'thread' ? `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Thread — YFC Americas</title>
</head>
<body style="margin:0; padding:0; background-color:#f5f5f3; font-family:Arial, sans-serif;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f5f5f3;">
    <tr>
      <td align="center" style="padding:0;">
        <table border="0" cellpadding="0" cellspacing="0" width="600" style="max-width:600px; background-color:#ffffff; border:1px solid #dddddd;">
          
          <!-- HERO BANNER -->
          <tr>
            <td style="background-color:#0a0a0a; padding:40px 32px; position:relative;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td valign="top">
                    <img src="https://mcusercontent.com/39ff8b1e68416b4dc01276350/images/a1b885f2-ec87-2adf-e494-e52630d5ce6b.png" width="64" alt="YFC" style="display:block; border:0;">
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:120px;">
                    <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">Edition ${activeMonth.issueEdition.includes('01') ? '01' : activeMonth.issueEdition.includes('02') ? '02' : activeMonth.issueEdition.includes('03') ? '03' : '04'} // ${activeMonth.monthName} ${activeMonth.year}</p>
                    <h1 style="margin:0; font-family:Arial, sans-serif; font-size:80px; font-weight:900; line-height:0.9; color:#ffffff; text-transform:uppercase; letter-spacing:-3px;">THE<br>THREAD</h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- HERO SUBHEADLINE -->
          <tr>
            <td style="background-color:#ffffff; padding:48px 40px; text-align:center;">
              <h2 style="margin:0 0 4px 0; font-family:Arial, sans-serif; font-size:72px; font-weight:900; line-height:0.92; color:#0a0a0a; text-transform:uppercase; letter-spacing:-2px;">${activeMonth.newsletterHeroTitle1 || 'A NEW'}</h2>
              <h2 style="margin:0 0 32px 0; font-family:Arial, sans-serif; font-size:72px; font-weight:900; line-height:0.92; color:#008CA5; text-transform:uppercase; letter-spacing:-2px;">${activeMonth.newsletterHeroTitle2 || 'CHAPTER'}</h2>
              <p style="margin:0; font-family:Arial, sans-serif; font-size:17px; font-weight:400; line-height:1.7; color:#333333;">${activeMonth.newsletterIntroText || ''}</p>
            </td>
          </tr>

          <!-- PRAYER FOCUS -->
          <tr>
            <td style="background-color:#f7f7f5; padding:52px 40px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:32px;">
                <tr><td style="border-top:4px solid #008CA5; font-size:0; line-height:0;">&nbsp;</td></tr>
              </table>
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">// Prayer</p>
              <h2 style="margin:0 0 36px 0; font-family:Arial, sans-serif; font-size:40px; font-weight:900; line-height:1; color:#0a0a0a; text-transform:uppercase; letter-spacing:-1px;">PRAYER FOCUS</h2>
              
              <!-- Point 1 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td valign="top" width="56">
                    <span style="font-family:Arial, sans-serif; font-size:48px; font-weight:900; color:#008CA5; line-height:1;">1</span>
                  </td>
                  <td valign="top" style="padding-top:8px; padding-bottom:24px;">
                    <p style="margin:0 0 2px 0; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:3px; color:#008CA5; text-transform:uppercase;">${activeMonth.prayerFocus1Title || 'Wisdom'}</p>
                    <p style="margin:0; font-family:Arial, sans-serif; font-size:15px; font-weight:400; line-height:1.6; color:#333333;">${activeMonth.prayerFocus1Desc || ''}</p>
                  </td>
                </tr>
              </table>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
                <tr><td style="border-top:1px solid #e5e5e5; font-size:0; line-height:0;">&nbsp;</td></tr>
              </table>
              
              <!-- Point 2 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td valign="top" width="56">
                    <span style="font-family:Arial, sans-serif; font-size:48px; font-weight:900; color:#008CA5; line-height:1;">2</span>
                  </td>
                  <td valign="top" style="padding-top:8px; padding-bottom:24px;">
                    <p style="margin:0 0 2px 0; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:3px; color:#008CA5; text-transform:uppercase;">${activeMonth.prayerFocus2Title || 'Protection'}</p>
                    <p style="margin:0; font-family:Arial, sans-serif; font-size:15px; font-weight:400; line-height:1.6; color:#333333;">${activeMonth.prayerFocus2Desc || ''}</p>
                  </td>
                </tr>
              </table>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
                <tr><td style="border-top:1px solid #e5e5e5; font-size:0; line-height:0;">&nbsp;</td></tr>
              </table>

              <!-- Point 3 -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td valign="top" width="56">
                    <span style="font-family:Arial, sans-serif; font-size:48px; font-weight:900; color:#008CA5; line-height:1;">3</span>
                  </td>
                  <td valign="top" style="padding-top:8px;">
                    <p style="margin:0 0 2px 0; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:3px; color:#008CA5; text-transform:uppercase;">${activeMonth.prayerFocus3Title || 'Fruitfulness'}</p>
                    <p style="margin:0; font-family:Arial, sans-serif; font-size:15px; font-weight:400; line-height:1.6; color:#333333;">${activeMonth.prayerFocus3Desc || ''}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- REGIONAL COORDINATORS -->
          <tr>
            <td style="background-color:#ffffff; padding:48px 40px;">
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">// Regional</p>
              <h2 style="margin:0 0 20px 0; font-family:Arial, sans-serif; font-size:32px; font-weight:900; line-height:1.05; color:#0a0a0a; text-transform:uppercase; letter-spacing:-0.5px;">NEW COMMUNICATION TEAM</h2>
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td valign="top">
                    <p style="margin:0 0 14px 0; font-family:Arial, sans-serif; font-size:15px; line-height:1.75; color:#333333;"><strong style="color:#0a0a0a;">Luis and Jaci Mercado</strong> have officially stepped into their roles as Communication Coordinators for YFC Americas, bringing a fresh vision for storytelling across the region.</p>
                    <p style="margin:0 0 24px 0; font-family:Arial, sans-serif; font-size:15px; line-height:1.75; color:#333333;">Their mission: to connect the stories, prayers, and vision of what God is doing from Canada to the Caribbean.</p>
                    <table border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background-color:#008CA5; padding:0;">
                          <a href="${config.storyLink}" target="_blank" style="display:inline-block; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:3px; color:#ffffff; text-transform:uppercase; text-decoration:none; padding:14px 28px;">Submit Your Story →</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- SCRIPTURE -->
          <tr>
            <td style="background-color:#0a0a0a; padding:52px 40px;">
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">// Reflection</p>
              <p style="margin:0 0 20px 0; font-family:Georgia, serif; font-size:28px; font-style:italic; line-height:1.35; color:#ffffff;">&ldquo;${activeMonth.scriptureQuote || ''}&rdquo;</p>
              <p style="margin:0 0 28px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:3px; color:#008CA5; text-transform:uppercase;">${activeMonth.scripturePassage || ''}</p>
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
                <tr><td style="border-top:1px solid #222222; font-size:0; line-height:0;">&nbsp;</td></tr>
              </table>
              <p style="margin:0; font-family:Arial, sans-serif; font-size:14px; line-height:1.85; color:#888888;">${activeMonth.scriptureDescr || ''}</p>
            </td>
          </tr>

          <!-- FEATURED STORY -->
          <tr>
            <td style="background-color:#ffffff; padding:48px 40px;">
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">// Featured Story</p>
              <h2 style="margin:0 0 24px 0; font-family:Arial, sans-serif; font-size:32px; font-weight:900; line-height:1.05; color:#0a0a0a; text-transform:uppercase; letter-spacing:-0.5px;">${activeMonth.featStoryTitle || ''}</h2>
              <p style="margin:0 0 28px 0; font-family:Arial, sans-serif; font-size:15px; line-height:1.8; color:#333333;">${activeMonth.featStoryDesc || ''}</p>
              <table border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border:2px solid #008CA5; padding:0;">
                    <a href="${config.storyLink}" target="_blank" style="display:inline-block; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:3px; color:#008CA5; text-transform:uppercase; text-decoration:none; padding:13px 28px;">Share a Story →</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- TESTIMONIAL VOICES -->
          <tr>
            <td style="background-color:#f7f7f5; padding:48px 40px;">
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">// Voices</p>
              <h2 style="margin:0 0 24px 0; font-family:Arial, sans-serif; font-size:32px; font-weight:900; line-height:1.05; color:#0a0a0a; text-transform:uppercase; letter-spacing:-0.5px;">VOICES FROM THE FIELD</h2>
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="background-color:#ffffff; padding:32px 28px; border-radius:10px;">
                    <p style="margin:0 0 24px 0; font-family:Georgia, serif; font-size:20px; font-style:italic; line-height:1.55; color:#1a1a1a;">&ldquo;${activeMonth.fieldVoiceQuote || ''}&rdquo;</p>
                    <p style="margin:0 0 2px 0; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:2px; color:#008CA5; text-transform:uppercase;">${activeMonth.fieldVoiceAuthor || ''}</p>
                    <p style="margin:0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:2px; color:#aaaaaa; text-transform:uppercase;">${activeMonth.fieldVoiceRegion || ''}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- REGIONAL UPDATES -->
          <tr>
            <td style="background-color:#0a0a0a; padding:52px 40px;">
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:#008CA5; text-transform:uppercase;">// Updates</p>
              <h2 style="margin:0 0 36px 0; font-family:Arial, sans-serif; font-size:40px; font-weight:900; line-height:1; color:#ffffff; text-transform:uppercase; letter-spacing:-1px;">REGIONAL UPDATES</h2>
              
              <h3 style="margin:0 0 12px 0; font-family:Arial, sans-serif; font-size:24px; font-weight:900; line-height:1.1; color:#ffffff; text-transform:uppercase; letter-spacing:-0.5px;">${activeMonth.update1Title || ''}</h3>
              <p style="margin:0 0 32px 0; font-family:Arial, sans-serif; font-size:14px; line-height:1.8; color:#888888;">${activeMonth.update1Desc || ''}</p>
              
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:32px;">
                <tr><td style="border-top:1px solid #222222; font-size:0; line-height:0;">&nbsp;</td></tr>
              </table>
              
              <h3 style="margin:0 0 12px 0; font-family:Arial, sans-serif; font-size:24px; font-weight:900; line-height:1.1; color:#ffffff; text-transform:uppercase; letter-spacing:-0.5px;">${activeMonth.update2Title || ''}</h3>
              <p style="margin:0; font-family:Arial, sans-serif; font-size:14px; line-height:1.8; color:#888888;">${activeMonth.update2Desc || ''}</p>
            </td>
          </tr>

          <!-- CELEBRATIONS -->
          <tr>
            <td style="background-color:#008CA5; padding:52px 40px;">
              <p style="margin:0 0 6px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:700; letter-spacing:4px; color:rgba(255,255,255,0.6); text-transform:uppercase;">// Wins</p>
              <h2 style="margin:0 0 40px 0; font-family:Arial, sans-serif; font-size:48px; font-weight:900; line-height:1; color:#ffffff; text-transform:uppercase; letter-spacing:-1px;">CELEBRATIONS</h2>
              ${(activeMonth.celebrations || []).map(win => `
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:16px;">
                <tr>
                  <td style="border:1px solid rgba(255,255,255,0.3); padding:20px 24px; background-color:rgba(255,255,255,0.08); border-radius:8px;">
                    <p style="margin:0; font-family:Arial, sans-serif; font-size:18px; font-weight:700; line-height:1.4; color:#ffffff;">${win}</p>
                  </td>
                </tr>
              </table>
              `).join('')}
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background-color:#0a0a0a; padding:52px 40px 40px 40px; text-align:center;">
              <p style="margin:0 0 16px 0; font-family:Arial, sans-serif; font-size:11px; font-weight:700; letter-spacing:3px; color:#008CA5; text-transform:uppercase;">The Thread</p>
              <p style="margin:0 0 28px 0; font-family:Arial, sans-serif; font-size:10px; font-weight:400; letter-spacing:2px; color:#555555; text-transform:uppercase;">a regional area of youth for christ international</p>
              <p style="margin:0; font-family:Arial, sans-serif; font-size:10px; color:#444444; line-height:1.7; letter-spacing:1px;">
                &copy; 2026 YFC AMERICAS &nbsp;|&nbsp; <a href="#" style="color:#008CA5; text-decoration:none; font-weight:700;">UNSUBSCRIBE</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>` : `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <title>Word of Month — YFC Americas</title>
</head>
<body style="margin:0; padding:40px 20px; background-color:#dfdfdc; font-family:Georgia, serif; color:#1a1a1a;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:550px; margin:0 auto; background-color:#ffffff; border:1px solid #cccccc; border-radius:8px;">
    <tr>
      <td style="padding:48px 40px;">
        <p style="font-size:10px; font-family:Arial, sans-serif; font-weight:bold; letter-spacing:3px; color:#008CA5; text-transform:uppercase; margin-bottom:12px;">WORD OF THE MONTH // REFLECTION</p>
        <span style="font-size:14px; font-family:Arial, sans-serif; color:#777777;">${activeMonth.monthName} ${activeMonth.year} Edition</span>
        <h1 style="font-size:36px; line-height:1.1; margin:16px 0 32px 0; font-weight:normal; letter-spacing:-1px;">${activeMonth.newsletterHeroTitle1 || 'HEARING FROM GOD'}</h1>
        
        <blockquote style="margin:0 0 36px 0; font-size:22px; line-height:1.45; font-style:italic; color:#008CA5; border-left:4px solid #008CA5; padding-left:24px;">
          &ldquo;${activeMonth.scriptureQuote || ''}&rdquo;
        </blockquote>
        
        <p style="font-size:11px; font-family:Arial, sans-serif; font-weight:bold; letter-spacing:2px; color:#0a0a0a; text-transform:uppercase; margin-bottom:24px;">— ${activeMonth.scripturePassage || ''}</p>
        
        <p style="font-size:15px; line-height:1.8; color:#333333; margin-bottom:40px;">${activeMonth.scriptureDescr || ''}</p>
        
        <hr style="border:0; border-top:1px solid #eaeaea; margin-bottom:32px;">
        
        <p style="font-size:12px; line-height:1.6; color:#999999; text-align:center;">
          Americas Area Council of Youth for Christ International • Conforming to 2026 guidelines
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

              const handleCopyAction = () => {
                navigator.clipboard.writeText(htmlString).then(() => {
                  setCopiedCodeText(true);
                  setTimeout(() => setCopiedCodeText(false), 2000);
                });
              };

              return (
                <div className="bg-white border-2 border-[#111111] shadow-[4px_4px_0px_0px_#111111] rounded overflow-hidden">
                  
                  {/* WORKSPACE SIDEBAR HEADER */}
                  <div className="bg-[#111111] text-white p-4 border-b-2 border-[#111111] flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-[#008CA5] font-mono text-[9px] font-black uppercase tracking-wider">
                        <Sparkles size={11} className="animate-pulse" />
                        <span>Official Campaign Design Layout (Reference Only)</span>
                      </div>
                      <h3 className="font-display font-black text-white text-sm uppercase tracking-tight mt-0.5">
                        {activeMonth.monthName} {activeMonth.year} Edition
                      </h3>
                      <p className="text-[10px] text-neutral-400 font-mono italic">
                        {activeMonth.issueEdition}
                      </p>
                    </div>
                  </div>

                  {/* DIRECT LIVE VIEW (NO TAB SELECTION BUTTONS) */}
                  {rightPanelTab === 'preview' && (
                    <div className="p-4 bg-neutral-200 max-h-[620px] overflow-y-auto font-sans leading-normal">
                      
                      {/* Browser mockup header */}
                      <div className="bg-white border-2 border-[#111111] rounded mb-1 px-3 py-2 flex items-center justify-between text-neutral-400 font-mono text-[9px] select-none">
                        <div className="flex gap-1 font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                        </div>
                        <span className="font-semibold bg-[#F4F4F2] px-3 py-0.5 rounded border border-neutral-200 truncate max-w-[200px]">
                          http://yfc_thread_${activeMonth.monthName.toLowerCase()}.html
                        </span>
                        <div className="w-4 h-4"></div>
                      </div>

                      {/* SIMULATED XHTML EMAIL CONTAINER FRAME */}
                      <div className="bg-white border-2 border-[#111111] max-w-[440px] mx-auto text-neutral-900 shadow-md">
                        
                        {activeMonth.issueType === 'thread' ? (
                          <div className="text-[11px]">
                            
                            {/* Email Hero Banner (Black block) */}
                            <div className="bg-[#0A0A0A] text-white p-6 relative">
                              <img src="https://mcusercontent.com/39ff8b1e68416b4dc01276350/images/a1b885f2-ec87-2adf-e494-e52630d5ce6b.png" width="44" alt="YFCI LOGO" className="mb-12" />
                              <span className="block font-mono text-[8px] text-[#008CA5] uppercase font-black tracking-widest">
                                Edition ${activeMonth.issueEdition.includes('01') ? '01' : activeMonth.issueEdition.includes('02') ? '02' : activeMonth.issueEdition.includes('03') ? '03' : '04'} // {activeMonth.monthName} {activeMonth.year}
                              </span>
                              <h1 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tighter leading-none mt-1 text-white">THE THREAD</h1>
                            </div>

                            {/* Hero Headlines */}
                            <div className="p-6 text-center border-b border-neutral-100">
                              <h2 className="font-display font-black text-3xl uppercase tracking-tighter text-neutral-900 leading-none">{activeMonth.newsletterHeroTitle1 || 'A NEW'}</h2>
                              <h2 className="font-display font-black text-3xl uppercase tracking-tighter text-[#008CA5] leading-none mt-1">{activeMonth.newsletterHeroTitle2 || 'CHAPTER'}</h2>
                              <p className="text-neutral-600 font-sans mt-4 leading-relaxed text-xs">
                                {activeMonth.newsletterIntroText || 'Placeholder intro summary...'}
                              </p>
                            </div>

                            {/* Prayer Point Highlights (Sand Canvas) */}
                            <div className="bg-[#F9F9F7] p-6 space-y-4 border-b border-neutral-200">
                              <div className="w-12 h-1 bg-[#008CA5] mb-2"></div>
                              <span className="block text-[8px] font-mono font-black text-[#008CA5] uppercase tracking-wider">// Prayer Requests</span>
                              <h3 className="font-display font-black text-2xl text-neutral-900 uppercase">PRAYER FOCUS</h3>
                              
                              <div className="space-y-4 pt-2 font-sans font-normal">
                                <div className="flex gap-3">
                                  <span className="font-display font-black text-3xl text-[#008CA5] leading-none">1</span>
                                  <div className="pt-1.5">
                                    <span className="font-mono text-[8px] font-black text-[#008CA5] uppercase tracking-widest block">{activeMonth.prayerFocus1Title || 'Wisdom'}</span>
                                    <p className="text-neutral-700 font-sans mt-0.5 leading-relaxed text-[11px]">{activeMonth.prayerFocus1Desc || '...'}</p>
                                  </div>
                                </div>
                                <hr className="border-neutral-200" />
                                <div className="flex gap-3">
                                  <span className="font-display font-black text-3xl text-[#008CA5] leading-none">2</span>
                                  <div className="pt-1.5">
                                    <span className="font-mono text-[8px] font-black text-[#008CA5] uppercase tracking-widest block">{activeMonth.prayerFocus2Title || 'Protection'}</span>
                                    <p className="text-neutral-700 font-sans mt-0.5 leading-relaxed text-[11px]">{activeMonth.prayerFocus2Desc || '...'}</p>
                                  </div>
                                </div>
                                <hr className="border-neutral-200" />
                                <div className="flex gap-3">
                                  <span className="font-display font-black text-3xl text-[#008CA5] leading-none">3</span>
                                  <div className="pt-1.5">
                                    <span className="font-mono text-[8px] font-black text-[#008CA5] uppercase tracking-widest block">{activeMonth.prayerFocus3Title || 'Fruitfulness'}</span>
                                    <p className="text-neutral-700 font-sans mt-0.5 leading-relaxed text-[11px]">{activeMonth.prayerFocus3Desc || '...'}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Coordinator Welcome message */}
                            <div className="p-6 space-y-3 bg-white border-b border-neutral-100 font-sans">
                              <span className="text-[8px] font-mono font-black text-[#008CA5] uppercase tracking-wider block">// Regional Staff Update</span>
                              <h3 className="font-display font-black text-lg text-neutral-900 uppercase">NEW COMMUNICATION TEAM</h3>
                              <p className="text-neutral-600 leading-relaxed text-[11px]">
                                <strong className="text-neutral-900">Luis and Jaci Mercado</strong> have officially stepped into their roles as Communication Coordinators for YFC Americas, bringing a fresh vision for storytelling across the region.
                              </p>
                              <p className="text-neutral-600 leading-relaxed text-[11px]">
                                Their mission: to connect the stories, prayers, and vision of what God is doing from Canada to the Caribbean.
                              </p>
                              <a 
                                href={config.storyLink} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-block py-2 px-4 bg-[#008CA5] text-white font-mono text-[9px] font-bold uppercase tracking-wider mt-2 border border-neutral-900 transition-colors"
                              >
                                Submit Your Story →
                              </a>
                            </div>

                            {/* Devotional quote (Black overlay) */}
                            <div className="bg-[#0A0A0A] text-white p-6 space-y-4">
                              <span className="text-[8px] font-mono text-[#008CA5] uppercase tracking-wider block font-black">// Reflection Devotional</span>
                              <p className="font-serif italic text-white text-base leading-relaxed font-sans">
                                &ldquo;{activeMonth.scriptureQuote || 'Keep the unity of the Spirit...'}&rdquo;
                              </p>
                              <span className="block font-mono text-[8px] text-[#008CA5] uppercase tracking-widest font-black">— {activeMonth.scripturePassage || 'Ephesians 4:3'}</span>
                              <hr className="border-neutral-800" />
                              <p className="text-neutral-400 font-sans text-[11px] leading-relaxed">
                                {activeMonth.scriptureDescr || 'Devotional commentary outline...'}
                              </p>
                            </div>

                            {/* Featured Impact story */}
                            <div className="p-6 bg-white border-b border-neutral-100 font-sans">
                              <span className="text-[8px] font-mono font-black text-[#008CA5] uppercase tracking-wider block">// Featured Story Spotlight</span>
                              <h3 className="font-display font-black text-lg text-neutral-900 uppercase mt-1 row-sans">
                                {activeMonth.featStoryTitle || 'Story Spotlight'}
                              </h3>
                              <div className="bg-neutral-100 border border-neutral-300 rounded p-4 text-center text-neutral-400 text-[10px] my-3 leading-normal font-mono select-none">
                                [Story Photography asset goes here]
                              </div>
                              <p className="text-[#333333] leading-relaxed text-[11px]">
                                {activeMonth.featStoryDesc || 'Spotlight narrative outline...'}
                              </p>
                              <a 
                                href={config.storyLink} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-block py-2 px-4 border border-[#008CA5] text-[#008CA5] font-mono text-[9px] font-bold uppercase tracking-wider mt-3"
                              >
                                Share Your Local Story →
                              </a>
                            </div>

                            {/* Voices from the field testimonial */}
                            <div className="p-6 bg-[#F9F9F7] border-b border-neutral-200 font-sans">
                              <span className="text-[8px] font-mono font-black text-[#008CA5] uppercase tracking-wider block">// Voices</span>
                              <h3 className="font-display font-black text-lg text-neutral-900 uppercase">Voices From the Field</h3>
                              <div className="bg-white p-4 border border-neutral-200 rounded mt-2 space-y-3 shadow-xs">
                                <p className="font-serif italic text-neutral-800 text-[13px] leading-relaxed">
                                  &ldquo;{activeMonth.fieldVoiceQuote || ' mentoring outreach testimonies...'}&rdquo;
                                </p>
                                <div className="text-[10px]">
                                  <span className="font-sans font-bold text-[#008CA5] uppercase tracking-wider block">{activeMonth.fieldVoiceAuthor || 'YFC Leader'}</span>
                                  <span className="font-mono text-neutral-400 uppercase tracking-widest text-[8px]">{activeMonth.fieldVoiceRegion || 'Americas'}</span>
                                </div>
                              </div>
                            </div>

                            {/* Regional updates bulletins */}
                            <div className="p-6 bg-[#0A0A0A] text-white font-sans space-y-4">
                              <span className="text-[8px] font-mono text-[#008CA5] uppercase tracking-wider block font-black">// Updates</span>
                              <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">REGIONAL UPDATES</h3>
                              
                              <div className="space-y-1">
                                <h4 className="font-display font-black text-sm uppercase text-white tracking-wide">{activeMonth.update1Title || 'Update Event 1'}</h4>
                                <p className="text-neutral-400 text-[11px] leading-relaxed">{activeMonth.update1Desc || '...'}</p>
                              </div>
                              <hr className="border-neutral-800" />
                              <div className="space-y-1">
                                <h4 className="font-display font-black text-sm uppercase text-white tracking-wide">{activeMonth.update2Title || 'Update Event 2'}</h4>
                                <p className="text-neutral-400 text-[11px] leading-relaxed">{activeMonth.update2Desc || '...'}</p>
                              </div>
                            </div>

                            {/* Celebrations wins block */}
                            <div className="p-6 bg-[#008CA5] text-white font-sans">
                              <span className="text-[8px] font-mono text-white/75 uppercase tracking-wider block font-black">// Wins</span>
                              <h3 className="font-display font-black text-3xl uppercase tracking-tighter text-white">CELEBRATIONS</h3>
                              
                              <div className="space-y-3 mt-4">
                                {(activeMonth.celebrations || []).map((win, j) => (
                                  <div key={j} className="p-3 bg-white/10 rounded border border-white/20 text-xs font-bold leading-normal">
                                    {win || 'Win details'}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Email Footer simulated block */}
                            <div className="bg-[#0A0A0A] p-6 text-center text-neutral-500 font-sans text-[9px] space-y-4">
                              <span className="text-[#008CA5] tracking-widest uppercase font-mono font-black text-[9px]">The Thread</span>
                              <p className="uppercase tracking-widest">A Regional Area of Youth for Christ International</p>
                              <div className="flex justify-center gap-4 text-[#008CA5] font-mono">
                                <span>Facebook</span> • <span>Instagram</span> • <span>Website</span>
                              </div>
                              <hr className="border-neutral-900" />
                              <p className="text-[8px] text-neutral-600 block">
                                &copy; 2026 YFC Americas • Conforming to official templates
                              </p>
                            </div>

                          </div>
                        ) : activeMonth.issueType === 'stories' ? (
                          // Simulated Stories from the Field Gathering dashboard
                          <div className="p-6 font-sans bg-white text-neutral-800 leading-relaxed text-[11px] space-y-4">
                            <span className="font-mono text-[9px] font-black text-emerald-600 uppercase tracking-widest block">// Regional Submission Portal Mockup</span>
                            <div className="p-4 bg-emerald-50 text-emerald-950 border border-emerald-400/25 rounded">
                              <h4 className="font-display font-black text-xs uppercase text-emerald-800 tracking-tight">Active Story Callout</h4>
                              <p className="text-[10px] text-emerald-900 mt-1 uppercase font-mono font-bold">DEADLINE CUTOFF: {activeMonth.sendDate}</p>
                            </div>
                            <p className="bg-neutral-50 p-4 border border-dashed border-neutral-200 rounded font-sans text-neutral-500 text-center text-[10px]">
                              📬 Local leaders submit testimonies, photo uploads, and team prayers directly to Luis & Mayra here.
                            </p>
                            <div className="pt-2 border-t border-neutral-100 flex justify-between items-center text-[9px] font-mono text-neutral-400">
                              <span>Americas Media Pipeline</span>
                              <span>Status: GATHERING</span>
                            </div>
                          </div>
                        ) : activeMonth.issueType === 'meeting' ? (
                          // Simulated Meeting dashboard mockup
                          <div className="p-6 font-sans bg-white text-neutral-800 leading-relaxed text-[11px] space-y-4">
                            <span className="font-mono text-[9px] font-black text-indigo-600 uppercase tracking-widest block">// Sync Meeting Outline Mockup</span>
                            <div className="p-4 bg-indigo-50 text-indigo-950 border border-indigo-400/25 rounded">
                              <h4 className="font-display font-black text-xs uppercase text-indigo-800 tracking-tight">{activeMonth.issueEdition}</h4>
                              <p className="text-[10px] text-indigo-900 mt-1 uppercase font-mono font-bold">SESSION TIME: {activeMonth.sendDate}</p>
                            </div>
                            <p className="bg-neutral-50 p-4 border border-dashed border-neutral-200 rounded font-sans text-neutral-500 text-center text-[10px]">
                              👥 Intranet Introductions & Technical Walkthrough on Google Meet.
                            </p>
                            <div className="pt-2 border-t border-neutral-100 flex justify-between items-center text-[9px] font-mono text-neutral-400">
                              <span>Joint Committee Sync</span>
                              <span>Status: PRE-SESSION</span>
                            </div>
                          </div>
                        ) : (
                          // Simulated Word of Month template visual
                          <div className="p-8 font-serif bg-white text-neutral-800 leading-relaxed text-[12px]">
                            <p className="font-mono font-black text-[#008CA5] uppercase text-[9px] mb-4 tracking-widest">// Word of Month</p>
                            <span className="text-neutral-400 block text-[10px] tracking-wide font-sans mb-1">{activeMonth.monthName} {activeMonth.year}</span>
                            <h1 className="text-3xl text-neutral-950 font-normal leading-tight font-serif uppercase tracking-tight my-2">
                              {activeMonth.newsletterHeroTitle1 || 'Hearing From God'}
                            </h1>
                            <blockquote className="border-l-4 border-[#008CA5] pl-4 italic text-[#008CA5] my-6 font-serif text-lg leading-normal">
                              &ldquo;{activeMonth.scriptureQuote || 'Scripture passage quote details...'}&rdquo;
                            </blockquote>
                            <span className="block font-mono font-black text-neutral-900 text-[8px] tracking-wider mb-4">— {activeMonth.scripturePassage || 'Verse'}</span>
                            <p className="text-neutral-700 text-xs">
                              {activeMonth.scriptureDescr || 'Devotional write-up details...'}
                            </p>
                            <hr className="border-neutral-200 mt-8 mb-4 border-t" />
                            <p className="text-[9px] font-mono text-center text-[#111111] opacity-70">
                              YFC Americas Area Council Editorial
                            </p>
                          </div>
                        )}

                      </div>
                    </div>
                  )}

                  {/* TAB 2: EDIT NEWSLETTER FOR THE DYNAMIC FIELDS IN REAL TIME */}
                  {rightPanelTab === 'edit-newsletter' && (
                    <div className="p-4 space-y-6 max-h-[620px] overflow-y-auto bg-white border-t border-neutral-100 text-xs text-neutral-700 font-sans">
                      
                      <div className="p-3 bg-[#E0F4F7] text-[#006D80] rounded border border-[#008CA5]/25 mb-4 text-[11px] font-mono">
                        📝 Writing copy here immediately updates the variables inside the "Live Preview" and "Raw XHTML Code" generator for <strong>{activeMonth.monthName}</strong>.
                      </div>

                      {/* HERO BANNER SECTION */}
                      <div className="space-y-3 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                        <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest">// Header Titles & Welcome Details</span>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Hero Line 1</label>
                            <input 
                              type="text"
                              value={activeMonth.newsletterHeroTitle1 || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'newsletterHeroTitle1', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="e.g. A NEW"
                              maxLength={24}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Hero Line 2</label>
                            <input 
                              type="text"
                              value={activeMonth.newsletterHeroTitle2 || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'newsletterHeroTitle2', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="e.g. CHAPTER"
                              maxLength={24}
                            />
                          </div>
                        </div>
                        <div className="space-y-1 font-sans">
                          <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Introduction / Greeting Text Paragraph</label>
                          <textarea 
                            value={activeMonth.newsletterIntroText || ''}
                            onChange={(e) => updateNewsletterField(activeMonth.id, 'newsletterIntroText', e.target.value)}
                            className="w-full bg-white p-2.5 border border-neutral-300 rounded text-xs leading-relaxed focus:outline-none font-sans"
                            placeholder="Write the newsletter intro greeting paragraph..."
                            rows={3}
                          />
                        </div>
                      </div>

                      {/* PRAYER FOCUS (3 POINTS) */}
                      {activeMonth.issueType === 'thread' && (
                        <div className="space-y-4 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                          <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest font-sans">// Prayer Points Focus</span>
                          
                          {/* Point 1 */}
                          <div className="space-y-2 pt-2 border-t border-neutral-250">
                            <span className="text-[9px] font-mono font-bold text-neutral-400 block">Prayer Point 1</span>
                            <div className="grid grid-cols-3 gap-2">
                              <input 
                                type="text"
                                value={activeMonth.prayerFocus1Title || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'prayerFocus1Title', e.target.value)}
                                className="col-span-1 bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                                placeholder="Title (e.g. Wisdom)"
                              />
                              <input 
                                type="text"
                                value={activeMonth.prayerFocus1Desc || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'prayerFocus1Desc', e.target.value)}
                                className="col-span-2 bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                                placeholder="Details..."
                              />
                            </div>
                          </div>

                          {/* Point 2 */}
                          <div className="space-y-2 pt-2 border-t border-neutral-250 font-sans">
                            <span className="text-[9px] font-mono font-bold text-neutral-400 block">Prayer Point 2</span>
                            <div className="grid grid-cols-3 gap-2">
                              <input 
                                type="text"
                                value={activeMonth.prayerFocus2Title || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'prayerFocus2Title', e.target.value)}
                                className="col-span-1 bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                                placeholder="Title (e.g. Protection)"
                              />
                              <input 
                                type="text"
                                value={activeMonth.prayerFocus2Desc || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'prayerFocus2Desc', e.target.value)}
                                className="col-span-2 bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                                placeholder="Details..."
                              />
                            </div>
                          </div>

                          {/* Point 3 */}
                          <div className="space-y-2 pt-2 border-t border-neutral-250 font-sans">
                            <span className="text-[9px] font-mono font-bold text-neutral-400 block">Prayer Point 3</span>
                            <div className="grid grid-cols-3 gap-2">
                              <input 
                                type="text"
                                value={activeMonth.prayerFocus3Title || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'prayerFocus3Title', e.target.value)}
                                className="col-span-1 bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                                placeholder="Title (e.g. Strength)"
                              />
                              <input 
                                type="text"
                                value={activeMonth.prayerFocus3Desc || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'prayerFocus3Desc', e.target.value)}
                                className="col-span-2 bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                                placeholder="Details..."
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* SCRIPTURE & REFLECTION SECTION */}
                      <div className="space-y-3 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                        <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest font-sans">// Scripture Reflection Detail</span>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="col-span-2 space-y-1 font-sans">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Scripture / Passage Ref</label>
                            <input 
                              type="text"
                              value={activeMonth.scripturePassage || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'scripturePassage', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                              placeholder="e.g. Proverbs 22:6"
                            />
                          </div>
                        </div>
                        <div className="space-y-1 font-sans">
                          <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Bible Verse Quote text</label>
                          <textarea 
                            value={activeMonth.scriptureQuote || ''}
                            onChange={(e) => updateNewsletterField(activeMonth.id, 'scriptureQuote', e.target.value)}
                            className="w-full bg-white p-2 border border-neutral-300 rounded text-xs text-neutral-800 leading-normal focus:outline-none font-sans"
                            placeholder="Type the scripture text quote..."
                            rows={2}
                          />
                        </div>
                        <div className="space-y-1 font-sans">
                          <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">reflection / devotional guide comments</label>
                          <textarea 
                            value={activeMonth.scriptureDescr || ''}
                            onChange={(e) => updateNewsletterField(activeMonth.id, 'scriptureDescr', e.target.value)}
                            className="w-full bg-white p-2.5 border border-neutral-300 rounded text-xs leading-relaxed text-neutral-800 focus:outline-none"
                            placeholder="Write specific context requests, reminders or regional commentary..."
                            rows={4}
                          />
                        </div>
                      </div>

                      {/* FEATURED STORY SECTION */}
                      {activeMonth.issueType === 'thread' && (
                        <div className="space-y-3 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                          <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest font-sans">// Featured Regional Story narrative</span>
                          <div className="space-y-1 font-sans">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Headline / Title</label>
                            <input 
                              type="text"
                              value={activeMonth.featStoryTitle || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'featStoryTitle', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none placeholder-gray-400"
                              placeholder="e.g. RECOVERY AND REBIRTH IN SANTIAGO"
                            />
                          </div>
                          <div className="space-y-1 font-sans">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Featured Story Body description</label>
                            <textarea 
                              value={activeMonth.featStoryDesc || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'featStoryDesc', e.target.value)}
                              className="w-full bg-white p-2.5 border border-neutral-300 rounded text-xs leading-relaxed focus:outline-none"
                              placeholder="Draft the body of the story here..."
                              rows={4}
                            />
                          </div>
                        </div>
                      )}

                      {/* VOICES FROM THE FIELD */}
                      {activeMonth.issueType === 'thread' && (
                        <div className="space-y-3 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                          <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest font-sans">// Field Voices (Quotes)</span>
                          <div className="space-y-1 font-sans">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Leader / Student Quote</label>
                            <textarea 
                              value={activeMonth.fieldVoiceQuote || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'fieldVoiceQuote', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="Quote..."
                              rows={2}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4 font-sans">
                            <div className="space-y-1">
                              <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">author Name</label>
                              <input 
                                type="text"
                                value={activeMonth.fieldVoiceAuthor || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'fieldVoiceAuthor', e.target.value)}
                                className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                                placeholder="e.g. Maria, Youth Leader"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">country / Region</label>
                              <input 
                                type="text"
                                value={activeMonth.fieldVoiceRegion || ''}
                                onChange={(e) => updateNewsletterField(activeMonth.id, 'fieldVoiceRegion', e.target.value)}
                                className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none font-sans"
                                placeholder="e.g. Colombia"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* REGIONAL BULLET UPDATES */}
                      {activeMonth.issueType === 'thread' && (
                        <div className="space-y-4 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                          <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest">// News Updates (2 Events)</span>
                          
                          <div className="space-y-2 pt-1 font-sans">
                            <label className="block text-[8px] font-mono text-neutral-400 uppercase tracking-wider">News Event Update 1</label>
                            <input 
                              type="text"
                              value={activeMonth.update1Title || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'update1Title', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs mb-1.5 focus:outline-none"
                              placeholder="Event 1 Title"
                            />
                            <textarea 
                              value={activeMonth.update1Desc || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'update1Desc', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="Event 1 description details..."
                              rows={2}
                            />
                          </div>

                          <div className="space-y-2 pt-2 border-t border-neutral-200">
                            <label className="block text-[8px] font-mono text-neutral-400 uppercase tracking-wider">News Event Update 2</label>
                            <input 
                              type="text"
                              value={activeMonth.update2Title || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'update2Title', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs mb-1.5 focus:outline-none"
                              placeholder="Event 2 Title"
                            />
                            <textarea 
                              value={activeMonth.update2Desc || ''}
                              onChange={(e) => updateNewsletterField(activeMonth.id, 'update2Desc', e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="Event 2 description details..."
                              rows={2}
                            />
                          </div>
                        </div>
                      )}

                      {/* CELEBRATIONS / WINS (3 POINTS) */}
                      {activeMonth.issueType === 'thread' && (
                        <div className="space-y-3 p-4 bg-neutral-50 rounded border border-neutral-250 font-sans">
                          <span className="block font-mono text-[9px] text-[#008CA5] uppercase font-black tracking-widest font-sans">// Celebrations (Wins Rows)</span>
                          
                          <div className="space-y-1">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider font-sans">Win Row 1</label>
                            <input 
                              type="text"
                              value={(activeMonth.celebrations || [])[0] || ''}
                              onChange={(e) => updateCelebration(activeMonth.id, 0, e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="Win Point 1 description..."
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Win Row 2</label>
                            <input 
                              type="text"
                              value={(activeMonth.celebrations || [])[1] || ''}
                              onChange={(e) => updateCelebration(activeMonth.id, 1, e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="Win Point 2 description..."
                            />
                          </div>
                          <div className="space-y-1 font-sans">
                            <label className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Win Row 3</label>
                            <input 
                              type="text"
                              value={(activeMonth.celebrations || [])[2] || ''}
                              onChange={(e) => updateCelebration(activeMonth.id, 2, e.target.value)}
                              className="w-full bg-white p-2 border border-neutral-300 rounded text-xs focus:outline-none"
                              placeholder="Win Point 3 description..."
                            />
                          </div>
                        </div>
                      )}

                    </div>
                  )}

                  {/* TAB 3: RAW XHTML CODE EDITOR */}
                  {rightPanelTab === 'code' && (
                    <div className="p-4 bg-neutral-900 border-t border-neutral-800 flex flex-col font-mono text-[10px]">
                      <div className="text-neutral-400 select-none pb-2 mb-2 border-b border-neutral-800 flex justify-between items-center">
                        <span>XHTML Campaign Template Code Output</span>
                        <span className="font-sans text-[9px] bg-neutral-800 text-neutral-300 py-0.5 px-2 rounded">Mailchimp Ready</span>
                      </div>
                      
                      <p className="text-neutral-500 font-sans text-xs leading-normal mb-3 select-none">
                        This template HTML output contains inline styles, explicit tabular alignments, and is compatible with Outlook, Mailchimp, HubSpot, and Salesforce campaigns.
                      </p>

                      <textarea 
                        readOnly
                        value={htmlString}
                        className="w-full p-2 bg-black text-neutral-150 border border-neutral-800 rounded h-[380px] font-mono select-all focus:outline-none resize-none leading-relaxed text-[9px]"
                      />
                      
                      <button 
                        onClick={handleCopyAction}
                        className="mt-4 w-full py-2 bg-[#008CA5] border border-neutral-100 hover:bg-[#006D80] text-white text-xs font-mono font-bold uppercase tracking-wider rounded shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Link2 size={13} />
                        <span>{copiedCodeText ? 'COPIED TO CLIPBOARD!' : 'COPY NEWSLETTER XHTML'}</span>
                      </button>
                    </div>
                  )}

                  {/* FORM GATHERING AND CO-WORKER BRIEFING INTEGRATED TO WORKSPACE */}
                  <div className="p-5 border-t-2 border-[#111111] bg-neutral-50 space-y-4 font-sans">
                    <div>
                      <span className="font-mono text-[9px] font-black uppercase text-[#008CA5] tracking-[0.2em] block">
                        // Story Gathering Registry Form
                      </span>
                      <p className="text-neutral-500 text-[11px] leading-normal mt-1 font-normal">
                        Submit regional update requests. This URL connects as the destination address for all [Submit Your Story] campaign actions.
                      </p>
                      <div className="mt-2 flex gap-2 font-mono">
                        <input 
                          type="url"
                          placeholder="https://forms.google.com/..."
                          value={config.storyLink}
                          onChange={(e) => setConfig({ ...config, storyLink: e.target.value })}
                          className="flex-1 text-xs p-2 border-2 border-[#111111] rounded focus:outline-none bg-white"
                        />
                        <button 
                          onClick={handleCopyLink}
                          className="px-3 bg-neutral-900 border-2 border-[#111111] hover:bg-[#008CA5] text-white text-[10px] font-bold uppercase cursor-pointer flex-shrink-0"
                        >
                          {copiedLink ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200">
                      <span className="font-mono text-[9px] font-black uppercase text-[#008CA5] tracking-[0.2em] block">
                        // Briefing Notes Memo (Mayra)
                      </span>
                      <p className="text-neutral-500 text-[11px] leading-normal mt-1 font-normal">
                        Draft comments or localized instructions for Mayra. This captures cleanly on print/PDF documents!
                      </p>
                      <textarea 
                        value={config.notesForMayra}
                        onChange={(e) => setConfig({...config, notesForMayra: e.target.value})}
                        placeholder="Write specific context requests, reminders or regional updates..."
                        className="w-full mt-2 p-2.5 bg-white border-2 border-[#111111] rounded text-[11px] text-neutral-800 leading-relaxed font-sans placeholder-gray-400 focus:outline-none"
                        rows={4}
                      />
                    </div>
                  </div>

                </div>
              );
            })()}
          </aside>

        </div>

        {/* ─── EXTRA SYNC BOARD STACK VIEW IN PRINT MODE ONLY ─── */}
        {printMode && (
          <div className="mt-8 p-6 bg-white border-2 border-[#111111] rounded space-y-4 max-w-full print-break-inside-avoid">
            <h3 className="font-display font-black text-[#111111] border-b-2 border-[#111111] pb-2 text-md tracking-wider uppercase">Story Gathering & Coordinator Briefings Map</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div>
                <span className="block font-bold text-[#008CA5] uppercase mb-1">Story Form Link URL</span>
                <span className="font-mono text-xs select-all text-[#111111] bg-[#F4F4F2] py-2 px-3 block rounded border-2 border-[#111111]">
                  {config.storyLink}
                </span>
                <span className="block text-[9px] text-neutral-400 mt-1">Copy and paste this link to direct field workers to feed submission records.</span>
              </div>
              <div>
                <span className="block font-bold text-[#008CA5] uppercase mb-1">Briefing Memo For Mayra</span>
                <p className="text-xs text-neutral-800 font-semibold whitespace-pre-wrap leading-relaxed">
                  {config.notesForMayra}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PRINT / EXPORT FOOTER BRAND ACCENT */}
        <div className="py-8 mt-12 border-t-2 border-[#111111] text-center">
          <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
            <span className="text-[#008CA5] font-black">YFC AMERICAS</span> • Communications Coordinators Grid • Luis & Jaci Mercado
          </p>
          <p className="text-[9px] text-neutral-400 mt-2 font-mono">
            Editorial management system for YFC Americas communications. Conforms to 2026 communications protocols.
          </p>
        </div>

      </main>



    </div>
  );
}
