import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  CheckCircle2, 
  Circle, 
  Clock, 
  User, 
  Info, 
  FileText, 
  ClipboardCopy, 
  Download, 
  Layers, 
  Briefcase, 
  Activity, 
  Compass, 
  ShieldAlert, 
  Palette, 
  Cpu, 
  Lock, 
  ChevronRight, 
  AlertCircle,
  ArrowRight,
  Check,
  TrendingUp,
  RotateCcw,
  BookOpen,
  Volume2,
  Play,
  HelpCircle,
  Calendar,
  Sparkles
} from 'lucide-react';
import { 
  monitoringTools, 
  campGuideSections, 
  voiceQuestions, 
  prepDocuments, 
  staticSchedule, 
  commonMistakes, 
  faqItems 
} from './data';
import { 
  MonitoringTool, 
  CampGuideSection, 
  VoiceQuestion, 
  PrepDocument 
} from './types';

export interface ColorPalette {
  id: string;
  name: string;
  vibe: string;
  contrastRating: string;
  description: string;
  hex: {
    header: string;
    primary: string;
    background: string;
    accent: string;
  };
  values: {
    slate50: string;
    slate100: string;
    slate200: string;
    slate300: string;
    slate800: string;
    slate900: string;
    slate950: string;
    blue50: string;
    blue105: string;
    blue650: string;
    blue700: string;
    blue800: string;
    blue900: string;
  };
}

export const recommendedPalettes: ColorPalette[] = [
  {
    id: "oceanic-corporate",
    name: "Oceanic Corporate Slate",
    vibe: "Professional & Trustworthy (Classical)",
    contrastRating: "AAA Match (6.2:1)",
    description: "Our default high-standard clean design. Deep slate blue elements paired with royal blue action blocks. This represents corporate logic, clarity, and authority in high-density dashboards.",
    hex: {
      header: "#0f172a",
      primary: "#1d4ed8",
      background: "#f1f5f9",
      accent: "#eff6ff"
    },
    values: {
      slate50: "#f8fafc",
      slate100: "#f1f5f9",
      slate200: "#e2e8f0",
      slate300: "#cbd5e1",
      slate800: "#1e293b",
      slate900: "#0f172a",
      slate950: "#020617",
      blue50: "#eff6ff",
      blue105: "#dbeafe",
      blue650: "#1d4ed8",
      blue700: "#1d4ed8",
      blue800: "#1e40af",
      blue900: "#1e3a8a"
    }
  },
  {
    id: "teal-executive",
    name: "Classic Teal Executive",
    vibe: "Analytical & Fresh Energy",
    contrastRating: "AA Match (5.4:1)",
    description: "A fresh and scientific color palette substituting standard blue with deep, elegant teals and light mint background bases. Highly refreshing, calming, and focused for daily task logging.",
    hex: {
      header: "#042f2e",
      primary: "#0f766e",
      background: "#eaf5f3",
      accent: "#ccfbef"
    },
    values: {
      slate50: "#f4fcfb",
      slate100: "#eaf5f3",
      slate200: "#cbdad6",
      slate300: "#b3c8c3",
      slate800: "#132d29",
      slate900: "#042f2e",
      slate950: "#021e1e",
      blue50: "#e6faf5",
      blue105: "#bbf7eb",
      blue650: "#0f766e",
      blue700: "#0f766e",
      blue800: "#115e59",
      blue900: "#134e4a"
    }
  },
  {
    id: "steel-charcoal",
    name: "Steel Charcoal & Alabaster",
    vibe: "Premium Swiss Minimalist",
    contrastRating: "AAA Match (7.2:1)",
    description: "Strict minimalist design. Features carbon element headers and primary deep slate buttons resting on soft silver/alabaster gray surfaces with amber details. Perfect for an elite editorial vibe.",
    hex: {
      header: "#18181b",
      primary: "#18181b",
      background: "#f4f4f5",
      accent: "#fef3c7"
    },
    values: {
      slate50: "#fafafa",
      slate100: "#f4f4f5",
      slate200: "#e4e4e7",
      slate300: "#d4d4d8",
      slate800: "#27272a",
      slate900: "#18181b",
      slate950: "#09090b",
      blue50: "#f3f4f6",
      blue105: "#e5e7eb",
      blue650: "#3f3f46",
      blue700: "#18181b",
      blue800: "#27272a",
      blue900: "#09090b"
    }
  },
  {
    id: "imperial-burgundy",
    name: "Imperial Burgundy & Rose Tint",
    vibe: "Warm Prestige & Editorial",
    contrastRating: "AA Match (5.8:1)",
    description: "A luxurious and warm corporate design pairing deep executive burgundy with soft, organic rose-white background layers. Highly engaging, with a custom academic publication look.",
    hex: {
      header: "#2d0a0e",
      primary: "#991b1b",
      background: "#faf5f6",
      accent: "#ffe4e6"
    },
    values: {
      slate50: "#fdfbfc",
      slate100: "#faf5f6",
      slate200: "#f3e8eb",
      slate300: "#e4d3d7",
      slate800: "#3b1e22",
      slate900: "#2d0a0e",
      slate950: "#1e0406",
      blue50: "#fff1f2",
      blue105: "#ffe4e6",
      blue650: "#991b1b",
      blue700: "#991b1b",
      blue800: "#7f1d1d",
      blue900: "#4c0519"
    }
  },
  {
    id: "indigo-intelligence",
    name: "Modern Indigo Intelligence",
    vibe: "Dynamic Technology & Innovation",
    contrastRating: "AAA Match (6.1:1)",
    description: "A highly smart technical palette centered around royal indigo and silver ice surfaces. Best for platforms displaying complex algorithms, modern systems, or interactive AI parameters.",
    hex: {
      header: "#1e1b4b",
      primary: "#4338ca",
      background: "#f1f1f7",
      accent: "#e0e7ff"
    },
    values: {
      slate50: "#fbfbfe",
      slate100: "#f1f1f7",
      slate200: "#e2e2ee",
      slate300: "#ccd0e5",
      slate800: "#1e1e38",
      slate900: "#1e1b4b",
      slate950: "#0f0e26",
      blue50: "#eff1fe",
      blue105: "#e0e7ff",
      blue650: "#4f46e5",
      blue700: "#4338ca",
      blue800: "#3730a3",
      blue900: "#312e81"
    }
  }
];

export default function App() {
  // Navigation Routing States
  // 'home' | 'monitoring' | 'camp' | 'schedule' | 'mistakes' | 'prepChecklist'
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedPaletteId, setSelectedPaletteId] = useState<string>('oceanic-corporate');
  
  // Search & filter states
  const [searchQuery, setSearchQuery] = useState('');
  
  // Monitoring Tool Selected
  const [selectedToolId, setSelectedToolId] = useState<string>('jr');
  
  // Camp Guide Section Selected
  const [selectedCampId, setSelectedCampId] = useState<string>('overview');
  
  // Voice category filter
  const [voiceCategory, setVoiceCategory] = useState<string>('All');
  
  // Text-To-Speech API simulation state
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  
  // Dynamic 10 Prep-Documents status tracker state
  const [localDocs, setLocalDocs] = useState<PrepDocument[]>(prepDocuments);
  const [docNotes, setDocNotes] = useState<Record<number, string>>({
    1: 'Need high-fidelity PNG/SVG files for standard light and dark background layers.',
    2: 'Will adopt the oceanic navy/slate layout standards outlined in the guide.',
    5: 'Draft correct vs incorrect templates specifically for Monthly KPI and OGSA Work Plans.',
    7: 'Setting up password protection under Vercel Deployment Protection standard tier.'
  });

  // KPI Interactive Calculator state
  const [kpiJan, setKpiJan] = useState<number>(20);
  const [kpiFebAdded, setKpiFebAdded] = useState<number>(10);
  const [kpiFebTotal, setKpiFebTotal] = useState<number>(30);
  const [kpiMarAdded, setKpiMarAdded] = useState<number>(0);
  const [kpiMarTotal, setKpiMarTotal] = useState<number>(30);

  // Toggle checklist of remaining 10 documents
  const handleToggleDocStatus = (id: number) => {
    setLocalDocs(prev => prev.map(doc => {
      if (doc.id === id) {
        const nextStatusMap: Record<string, 'Pending' | 'In Progress' | 'Completed'> = {
          'Pending': 'In Progress',
          'In Progress': 'Completed',
          'Completed': 'Pending'
        };
        return { ...doc, status: nextStatusMap[doc.status] };
      }
      return doc;
    }));
  };

  const handleDocNoteChange = (id: number, text: string) => {
    setDocNotes(prev => ({ ...prev, [id]: text }));
  };

  // Convert foreign exchange mock helper
  const [exchangeUsdAmount, setExchangeUsdAmount] = useState<number>(100);
  const [exchangeRate, setExchangeRate] = useState<number>(58.60);

  // Trigger TTS
  const handleSpeakQuestion = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85; // Slow, polite speech rate as specified
      
      utterance.onstart = () => setSpeakingText(text);
      utterance.onend = () => setSpeakingText(null);
      utterance.onerror = () => setSpeakingText(null);
      
      window.speechSynthesis.speak(utterance);
    } else {
      // Offline fallback animation simulation
      setSpeakingText(text);
      setTimeout(() => setSpeakingText(null), 2500);
    }
  };

  // Copy Template Snippet to Clipboard
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // Quick statistics
  const totalCompletedPrep = localDocs.filter(d => d.status === 'Completed').length;
  const totalInProgressPrep = localDocs.filter(d => d.status === 'In Progress').length;
  const totalPendingPrep = localDocs.filter(d => d.status === 'Pending').length;

  const currentSelectedTool = monitoringTools.find(tool => tool.id === selectedToolId) || monitoringTools[0];
  const currentSelectedCamp = campGuideSections.find(c => c.id === selectedCampId) || campGuideSections[0];

  const currentPalette = recommendedPalettes.find(p => p.id === selectedPaletteId) || recommendedPalettes[0];

  return (
    <div 
      style={{
        '--color-slate-50': currentPalette.values.slate50,
        '--color-slate-100': currentPalette.values.slate100,
        '--color-slate-200': currentPalette.values.slate200,
        '--color-slate-300': currentPalette.values.slate300,
        '--color-slate-800': currentPalette.values.slate800,
        '--color-slate-900': currentPalette.values.slate900,
        '--color-slate-950': currentPalette.values.slate950,
        '--color-blue-50': currentPalette.values.blue50,
        '--color-blue-100': currentPalette.values.blue105,
        '--color-blue-500': currentPalette.values.blue650,
        '--color-blue-600': currentPalette.values.blue700,
        '--color-blue-700': currentPalette.values.blue700,
        '--color-blue-800': currentPalette.values.blue800,
        '--color-blue-900': currentPalette.values.blue900,
        '--color-brand-600': currentPalette.values.blue700,
        '--color-brand-700': currentPalette.values.blue800,
      } as React.CSSProperties}
      className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans select-none overflow-x-hidden transition-colors duration-300"
    >
      
      {/* Top Professional Header Bar */}
      <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 sm:px-6 shrink-0 z-30 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-slate-950 font-display tracking-tight">
                Dadi Staff Guide Portal
              </h1>
              <span className="hidden sm:inline bg-blue-50 border border-blue-100 text-blue-600 text-[9px] font-bold px-2 py-0.5 rounded font-mono uppercase tracking-widest leading-none">
                INTERNAL ONLY
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 italic truncate max-w-[280px] sm:max-w-md">
              Dadi Monitoring Guide, Parent & Child English Camp Guide Website
            </p>
          </div>
        </div>

        {/* Action Right section with Stats Counter */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-4 bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-100">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-slate-500">Prep Files Finished:</span>
              <span className="font-mono font-bold text-slate-800">{totalCompletedPrep}/10</span>
            </div>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-slate-500 font-mono">Platform:</span>
              <span className="bg-indigo-50 px-2 py-0.5 rounded text-[11px] text-indigo-600 font-bold font-mono">Vercel Edge</span>
            </div>
          </div>

          <button
            onClick={() => {
              // Export full state as Markdown file
              let md = `# Dadi Staff Guide Portal - Pre-Deployment Audit\n`;
              md += `Generated: ${new Date().toISOString()}\n\n`;
              md += `## Pre-Departure Document checklist Priority List\n`;
              localDocs.forEach(d => {
                md += `- [${d.status === 'Completed' ? 'x' : ' '}] Priority ${d.id}: **${d.name}**\n`;
                md += `  * Why Needed: ${d.whyNeeded}\n`;
                if (docNotes[d.id]) {
                  md += `  * Coordinator Notes: ${docNotes[d.id]}\n`;
                }
                md += `\n`;
              });
              const blob = new Blob([md], { type: 'text/markdown' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `dadi-launch-preparation-audit.md`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="bg-blue-600 hover:bg-blue-500 text-xs px-3 py-2 rounded text-white font-medium transition-all shadow-sm flex items-center gap-1.5 active:scale-95 hover:shadow-blue-105"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Audit Draft</span>
          </button>
        </div>
      </header>

      {/* Main Framework Container */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* SIDEBAR NAVIGATION - High Density layout */}
        <aside className="w-64 bg-white border-r border-slate-150 p-4 flex flex-col justify-between shrink-0 hidden md:flex font-mono text-xs">
          <div className="space-y-6">
            
            {/* Nav Title block */}
            <div>
              <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
                Main Sitemap Directories
              </h2>
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('home')}
                  className={`w-full flex items-center justify-between p-2.5 rounded transition text-left ${
                    activeTab === 'home' 
                      ? 'bg-blue-50 border border-blue-100/50 text-blue-600 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Portal Overview</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">Hub</span>
                </button>

                <button
                  onClick={() => setActiveTab('monitoring')}
                  className={`w-full flex items-center justify-between p-2.5 rounded transition text-left ${
                    activeTab === 'monitoring' 
                      ? 'bg-blue-50 border border-blue-100/50 text-blue-600 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    <span>Monitoring Tools</span>
                  </div>
                  <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold">8 Tools</span>
                </button>

                <button
                  onClick={() => setActiveTab('camp')}
                  className={`w-full flex items-center justify-between p-2.5 rounded transition text-left ${
                    activeTab === 'camp' 
                      ? 'bg-blue-50 border border-blue-100/50 text-blue-600 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4" />
                    <span>English Camp Staff</span>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">Camp</span>
                </button>

                <button
                  onClick={() => setActiveTab('schedule')}
                  className={`w-full flex items-center justify-between p-2.5 rounded transition text-left ${
                    activeTab === 'schedule' 
                      ? 'bg-blue-50 border border-blue-100/50 text-blue-600 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Checking Schedule</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-1.2 py-0.5 rounded">Timelines</span>
                </button>

                <button
                  onClick={() => setActiveTab('mistakes')}
                  className={`w-full flex items-center justify-between p-2.5 rounded transition text-left ${
                    activeTab === 'mistakes' 
                      ? 'bg-blue-50 border border-blue-100/50 text-blue-600 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Mistakes & FAQ</span>
                  </div>
                  <span className="text-[10px] bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded font-bold">Avoid</span>
                </button>

                <button
                  onClick={() => setActiveTab('prepChecklist')}
                  className={`w-full flex items-center justify-between p-2.5 rounded transition text-left ${
                    activeTab === 'prepChecklist' 
                      ? 'bg-blue-50 border border-blue-100/50 text-blue-600 font-bold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Prep Priorities</span>
                  </div>
                  <span className="text-[10px] bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded font-bold">10 Files</span>
                </button>
              </nav>
            </div>

            {/* Platform spec details */}
            <div className="border-t border-slate-100 pt-4 px-2">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Vercel Strategy</h3>
              <div className="bg-slate-50 p-2.5 rounded border border-slate-150 text-[11px] leading-relaxed text-slate-600">
                <span className="text-blue-600 font-semibold">Recommended Deployment Platform:</span> Static documentation / guide site generated using <span className="text-slate-900 font-medium">Next.js deployed directly on Vercel</span>. Easy, Git-backed setup with Zero Database overhead for Phase 1.
              </div>
            </div>

          </div>

          {/* Bottom Compliance Box */}
          <div className="p-3 bg-slate-50 rounded border border-slate-150 text-[10px] space-y-2">
            <div className="flex items-center gap-1 font-semibold text-slate-705">
              <Lock className="w-3 h-3 text-emerald-650" />
              <span>Access & Security</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              We recommend setting up <span className="text-amber-700">Deployment Password Protection</span> within your Vercel admin dashboard directory settings to safeguard internal check rules.
            </p>
          </div>
        </aside>

        {/* MAIN COMPACT GUIDE VIEWPORT AREA */}
        <main className="flex-1 flex flex-col overflow-y-auto bg-slate-50/50 p-3 sm:p-5 lg:p-6 space-y-6">
          
          {/* Visible Navigation bar on mobile screen */}
          <div className="md:hidden flex flex-wrap gap-1.5 bg-white p-2 rounded-lg border border-slate-200 font-mono text-xs shadow-sm">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-1.5 rounded transition ${activeTab === 'home' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('monitoring')}
              className={`px-3 py-1.5 rounded transition ${activeTab === 'monitoring' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Monitoring Guide
            </button>
            <button
              onClick={() => setActiveTab('camp')}
              className={`px-3 py-1.5 rounded transition ${activeTab === 'camp' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Camp operations
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-3 py-1.5 rounded transition ${activeTab === 'schedule' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Schedule
            </button>
            <button
              onClick={() => setActiveTab('mistakes')}
              className={`px-3 py-1.5 rounded transition ${activeTab === 'mistakes' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Mistakes / FAQ
            </button>
            <button
              onClick={() => setActiveTab('prepChecklist')}
              className={`px-3 py-1.5 rounded transition ${activeTab === 'prepChecklist' ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              10 Prep-Files
            </button>
          </div>

          <AnimatePresence mode="wait">
            
            {/* TAB 1: PORTAL OVERVIEW / HOME */}
            {activeTab === 'home' && (
              <motion.div
                key="home-tab"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                
                {/* Visual Header Block for Dadi Portal name */}
                <div className="bg-gradient-to-r from-white via-blue-50/20 to-white p-6 rounded-2xl border border-slate-200/80 relative overflow-hidden shadow-sm">
                  <div className="absolute right-0 top-0 w-64 h-64 bg-blue-150 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
                  
                  <span className="bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase tracking-wider mb-3.5 inline-block">
                    Official Staff Hub
                  </span>

                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display tracking-tight leading-snug">
                    Dadi Monitoring Guide, Parent & Child English Camp Guide Website
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm max-w-3xl mt-2 leading-relaxed font-sans">
                    Welcome to the <strong>Dadi Staff Guide Portal</strong>. This site defines the operational blueprints, monitoring tool parameters, and Parent-Child Camp check plans. Select either coordinate area below or browse templates to align checking schedules.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    
                    {/* Core Area A Block */}
                    <div 
                      onClick={() => setActiveTab('monitoring')}
                      className="bg-white hover:bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-indigo-200 transition cursor-pointer group shadow-xs hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:scale-110 transition shrink-0">
                          <Activity className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 font-display">Employee Monitoring Tools Guide</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                            Includes checking details for JR, Weekly To-Do list, static calendar sync, OGSA Work Plans, and KPI rules.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-indigo-600 font-mono mt-4 font-semibold group-hover:underline justify-end">
                        <span>Access Monitoring Panel</span>
                        <ChevronRight className="w-3" />
                      </div>
                    </div>

                    {/* Core Area B Block */}
                    <div 
                      onClick={() => setActiveTab('camp')}
                      className="bg-white hover:bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-emerald-200 transition cursor-pointer group shadow-xs hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 group-hover:scale-110 transition shrink-0">
                          <Compass className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 font-display">Parent & Child English Camp Staff Guide</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                            Comprehensive operations toolkit covering pre-arrival letters, airport pickups, tours, souvenirs, and exchange support.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-mono mt-4 font-semibold group-hover:underline justify-end">
                        <span>Access Coordinator Guide</span>
                        <ChevronRight className="w-3" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Quick informational table for static recommendation */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-blue-600" />
                      <h4 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider">
                        Best Website Implementation Blueprint (Our Expert Recommendation)
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">MVP Standard v1.0</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                      <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block mb-1">Website Type</span>
                      <strong className="text-xs text-slate-800 block">Internal documentation / guide website</strong>
                      <p className="text-[11px] text-slate-500 leading-normal mt-1 text-light">
                        Provides clean operational checklists to prevent staff errors.
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                      <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block mb-1">Hosting Platform</span>
                      <strong className="text-xs text-slate-800 block">Next.js deployed on Vercel</strong>
                      <p className="text-[11px] text-slate-500 leading-normal mt-1 text-light">
                        Supports easy markdown structure, instant preview URLs, and speed.
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                      <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block mb-1">Database Standard</span>
                      <strong className="text-xs text-slate-800 block">Not needed for the first version</strong>
                      <p className="text-[11px] text-slate-500 leading-normal mt-1 text-light">
                        Keeps structural files inside GitHub markdown to minimize operational cost.
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-150">
                      <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block mb-1">Target Users</span>
                      <strong className="text-xs text-slate-800 block">Staff, OIs, Monitoring staff, Coordinators</strong>
                      <p className="text-[11px] text-slate-500 leading-normal mt-1 text-light">
                        Helps staff check JR, calendars, and supervise the English camps.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Navigation Cards or Latest Reminders section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Latest Operational Reminders (7 cols) */}
                  <div className="col-span-12 lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-display border-b border-slate-100 pb-2.5 mb-4">
                      Latest Portal Updates & Rules Checklist
                    </h4>
                    
                    <div className="space-y-3 font-mono text-[11px] sm:text-xs">
                      
                      <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border-l-4 border-l-blue-500">
                        <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-800 block mb-0.5">Job Responsibility (JR) Monthly Updates</strong>
                          <span className="text-slate-600 block font-sans">
                            Every OIC must update their department JR on WeDrive by the <span className="text-amber-700 font-bold">31st of each month</span>. Mary Joyce reviews them on the 1st of the next month. Keep resigned employees listed and highlighted grey.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border-l-4 border-l-emerald-500">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-800 block mb-0.5">English Camp Arrival Protocol</strong>
                          <span className="text-slate-600 block font-sans">
                            Always coordinate private shuttles from Manila NAIA airport to Clark hotels. Standardize route selections according to our <strong>Arrival Route Decision Tree</strong> based on guest exhaustion levels.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border-l-4 border-l-amber-500">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-800 block mb-0.5">Strict Monthly KPI Formatting Rules</strong>
                          <span className="text-slate-600 block font-sans">
                            Never enter absolute integers alone. Present running totals along with net growth parameters in brackets, like: <span className="text-slate-955 font-semibold">"30 (+10)"</span>. Use "/" or "N/A" for null cells.
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* 10 Prep-Documents progression card (5 cols) */}
                  <div className="col-span-12 lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between shadow-sm">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-display border-b border-slate-100 pb-2.5 mb-3.5">
                        Pre-Launch Document Checklist
                      </h4>
                      <p className="text-slate-600 text-xs leading-relaxed font-sans mb-4">
                        We recommend preparing the following 10 additional administrative assets/files to complete the Dadi-branded operational launch on Vercel:
                      </p>

                      <div className="space-y-1.5 font-mono text-[11px]">
                        {localDocs.slice(0, 5).map(doc => (
                          <div key={doc.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded border border-slate-150">
                            <span className="text-slate-700 truncate max-w-[150px]">{doc.name}</span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                              doc.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                              doc.status === 'In Progress' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                              'bg-slate-100 text-slate-500 border border-slate-200'
                            }`}>
                              {doc.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab('prepChecklist')}
                      className="mt-4 w-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold text-slate-705 py-2.5 rounded-lg flex items-center justify-center gap-1 font-mono transition"
                    >
                      <span>Manage All 10 Prep Files</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

                {/* Visual Color Palette Advisory & Interactive Selector Section */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2">
                      <Palette className="w-5 h-5 text-blue-600" />
                      <h4 className="text-base font-bold text-slate-900 font-display">
                        Corporate Color Palette Selector & Consultant
                      </h4>
                    </div>
                    <p className="text-slate-605 text-xs mt-1.5 leading-relaxed font-sans max-w-4xl">
                      To help you choose the best aesthetic direction for your portal, we have designed <strong>5 professional, high-fidelity corporate color palettes</strong>. Each palette meets or exceeds accessibility standards, offers beautiful contrasting element pairings, and carries a unique professional vibe. Click <strong>"Apply Palette"</strong> on any choice below to instantly preview the entire website with that theme!
                    </p>
                  </div>

                  {/* Themes Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    {recommendedPalettes.map((palette) => {
                      const isActive = selectedPaletteId === palette.id;
                      return (
                        <div 
                          key={palette.id}
                          className={`p-4 rounded-xl border transition flex flex-col justify-between h-full ${
                            isActive 
                              ? 'border-blue-600 bg-blue-50/10 shadow-sm ring-2 ring-blue-500/10' 
                              : 'border-slate-200 bg-slate-50/30 hover:bg-slate-50/50 hover:border-slate-300'
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Color Header Swatch Bar */}
                            <div className="flex items-center gap-1.5 justify-between">
                              <span className="text-[10px] font-mono uppercase bg-slate-100 px-1.5 py-0.5 rounded font-bold text-slate-600">
                                {palette.contrastRating}
                              </span>
                              <div className="flex gap-1">
                                <span className="w-2.5 h-2.5 rounded-full border border-slate-200 shadow-3xs" style={{ backgroundColor: palette.hex.header }} title="Header color"></span>
                                <span className="w-2.5 h-2.5 rounded-full border border-slate-200 shadow-3xs" style={{ backgroundColor: palette.hex.primary }} title="Primary button"></span>
                                <span className="w-2.5 h-2.5 rounded-full border border-slate-200 shadow-3xs" style={{ backgroundColor: palette.hex.background }} title="Page background"></span>
                                <span className="w-2.5 h-2.5 rounded-full border border-slate-200 shadow-3xs" style={{ backgroundColor: palette.hex.accent }} title="Accent badges"></span>
                              </div>
                            </div>

                            <div>
                              <strong className="text-xs text-slate-900 font-display block">
                                {palette.name}
                              </strong>
                              <span className="text-[10px] italic text-slate-505 block">
                                {palette.vibe}
                              </span>
                            </div>

                            <p className="text-[11px] text-slate-600 leading-relaxed font-sans line-clamp-4">
                              {palette.description}
                            </p>
                          </div>

                          <button
                            onClick={() => setSelectedPaletteId(palette.id)}
                            className={`mt-4 w-full py-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase rounded-lg transition active:scale-95 border ${
                              isActive 
                                ? 'bg-blue-700 text-white border-blue-800 pointer-events-none' 
                                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 shadow-3xs'
                            }`}
                          >
                            {isActive ? '✓ Selected' : 'Apply Palette'}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive Status Bar */}
                  <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-150 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="text-slate-500">Active Blueprint Theme:</span>
                      <strong className="text-slate-800 uppercase font-bold">{currentPalette.name}</strong>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400 text-[10px]">CURRENT HEX BINDINGS:</span>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] bg-white border border-slate-200 px-2 py-1 rounded">
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: currentPalette.hex.header}}></span> Headers: {currentPalette.hex.header}</span>
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: currentPalette.hex.primary}}></span> Button: {currentPalette.hex.primary}</span>
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: currentPalette.hex.background}}></span> Page Bg: {currentPalette.hex.background}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statutory Internal Guide Disclaimer footer */}
                <div className="bg-rose-50 rounded-xl p-4 border border-rose-100 flex items-start gap-3.5 text-xs text-rose-800 leading-relaxed max-w-4xl shadow-xs">
                  <span className="px-2 py-0.5 bg-rose-100 border border-rose-200 text-rose-700 rounded text-[10px] uppercase tracking-wider font-mono shrink-0 font-bold">
                    Disclaimer Notice
                  </span>
                  <p className="font-sans">
                    <strong>INTERNAL USE ONLY:</strong> This website acts strictly as an operational guidance and training handbook directory for active Dadi coordinators, OICs, and monitoring leads. The templates, parameters, and routes written inside must be kept private within verified corporate folders.
                  </p>
                </div>

              </motion.div>
            )}

            {/* TAB 2: EMPLOYEE MONITORING TOOLS GUIDE */}
            {activeTab === 'monitoring' && (
              <motion.div
                key="monitoring-tab"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                
                {/* Visual Header Block span */}
                <div className="col-span-12 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <h2 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
                    <Activity className="w-5 h-5 text-indigo-600" />
                    <span>Employee Monitoring Tools Guide</span>
                  </h2>
                  <p className="text-slate-600 text-xs mt-1 max-w-3xl leading-relaxed">
                    Under corporate guidelines, department OICs list and track various employee instruments continuously. Select a tool below to access exact checking parameters, WeDrive directories, and administrative rules.
                  </p>
                </div>

                {/* Left side checklist stack: 8 tools (5 cols) */}
                <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
                  <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-slate-100 pb-2">
                      Active Monitoring Instruments
                    </h3>
                    
                    <div className="space-y-1.5 font-mono text-[11px] sm:text-xs">
                      {monitoringTools.map(tool => {
                        const isSelected = selectedToolId === tool.id;
                        return (
                          <div
                            key={tool.id}
                            onClick={() => setSelectedToolId(tool.id)}
                            className={`p-3 rounded-lg border cursor-pointer transition flex items-center justify-between transition-all ${
                              isSelected 
                                ? 'bg-indigo-50 border-indigo-400 text-indigo-700 font-bold ring-2 ring-indigo-100' 
                                : 'bg-slate-50 border-slate-150 hover:bg-slate-100/70 text-slate-705'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-indigo-500 animate-pulse' : 'bg-slate-350'}`}></span>
                              <span>{tool.name}</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-indigo-600 translate-x-1 font-bold' : 'text-slate-400'}`} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* High Density Correct KPI Format Interactive Visual block */}
                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
                    <div className="flex items-center gap-1.5 font-mono border-b border-slate-100 pb-2">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        Interactive Monthly KPI Format Trainer
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                      Our corporate audit mandates entering January totals and highlighting subsequent months with monthly progress additions. Use the trainer below to see how our format operates.
                    </p>

                    <div className="space-y-3 text-[11px] font-mono">
                      <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded border border-slate-150">
                        <div>
                          <label className="text-slate-500 block mb-0.5 uppercase text-[9px]">January total count</label>
                          <input 
                            type="number" 
                            value={kpiJan} 
                            onChange={(e) => setKpiJan(Math.abs(parseInt(e.target.value) || 0))}
                            className="bg-white text-slate-900 p-1 rounded border border-slate-250 w-full text-center focus:outline-none focus:border-indigo-500 font-bold text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-slate-500 block mb-0.5 uppercase text-[9px]">Feb added amount</label>
                          <input 
                            type="number" 
                            value={kpiFebAdded} 
                            onChange={(e) => {
                              const val = Math.abs(parseInt(e.target.value) || 0);
                              setKpiFebAdded(val);
                              setKpiFebTotal(kpiJan + val);
                            }}
                            className="bg-white text-slate-900 p-1 rounded border border-slate-250 w-full text-center focus:outline-none focus:border-indigo-500 font-bold text-xs"
                          />
                        </div>
                      </div>

                      {/* Display Table Compare */}
                      <div className="bg-white border border-slate-200 rounded overflow-hidden shadow-xs">
                        <table className="w-full text-left text-[11px] border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase">
                              <th className="p-2 border-b border-slate-200">Month</th>
                              <th className="p-2 border-b border-slate-200 text-rose-600 font-bold">🚫 Wrong Absolute</th>
                              <th className="p-2 border-b border-slate-200 text-emerald-700 font-bold">✅ Correct Dadi Format</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="p-2 border-b border-slate-100 text-slate-700 font-semibold">January</td>
                              <td className="p-2 border-b border-slate-100 text-slate-400">20</td>
                              <td className="p-2 border-b border-slate-100 text-slate-800 font-semibold">{kpiJan}</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-b border-slate-100 text-slate-700 font-semibold">February</td>
                              <td className="p-2 border-b border-slate-100 text-slate-400">{kpiFebTotal}</td>
                              <td className="p-2 border-b border-slate-100 font-bold text-emerald-700">{kpiFebTotal} (+{kpiFebAdded})</td>
                            </tr>
                            <tr>
                              <td className="p-2 text-slate-400">March (No Data)</td>
                              <td className="p-2 text-slate-400">0</td>
                              <td className="p-2 font-bold text-slate-400">N/A or /</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[10px] text-slate-400 italic block font-sans">
                        OICs must check that zero-progress sectors are logged with N/A or slashes to preserve grid architecture.
                      </p>
                    </div>
                  </div>

                </div>

                {/* Right side Detailed Spec sheet (7 cols) */}
                <div className="col-span-12 lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
                  
                  {/* Detailed Spec header */}
                  <div className="border-b border-slate-100 pb-3">
                    <span className="text-[10px] text-indigo-600 font-bold tracking-wider uppercase font-mono">
                      Corporate Checklist Specification
                    </span>
                    <h2 className="text-xl font-bold font-display text-slate-900 tracking-tight mt-0.5">
                      {currentSelectedTool.name}
                    </h2>
                    <p className="text-xs text-slate-500 mt-2 italic max-w-2xl leading-relaxed">
                      "{currentSelectedTool.purpose}"
                    </p>
                  </div>

                  {/* Core Content items */}
                  <div className="space-y-4">
                    
                    {/* Checking rules array parameters */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">
                        Mandated Checks / What to Inspect:
                      </span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {currentSelectedTool.requiredChecks.map((chk, index) => (
                          <div key={index} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded border border-slate-150 text-xs">
                            <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-bold font-mono shrink-0">
                              0{index + 1}
                            </span>
                            <span className="text-slate-700 leading-normal font-sans">{chk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Schedule block */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">
                          Checking Frequency & Deadline
                        </span>
                        <span className="text-slate-800 font-semibold">{currentSelectedTool.schedule}</span>
                      </div>
                      
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">
                          Assigned Directory / Source References
                        </span>
                        <span className="text-slate-800 font-sans block">{currentSelectedTool.referenceSource}</span>
                      </div>
                    </div>

                    {/* Red Alarm Important reminders */}
                    <div className="bg-rose-50 p-3.5 rounded-lg border border-rose-100 text-rose-800 text-xs flex items-start gap-2.5 leading-relaxed font-sans">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                      <div>
                        <strong className="text-rose-950 font-bold">Important Administrator Reminder:</strong>
                        <p className="mt-0.5 text-slate-600 text-light">{currentSelectedTool.reminder}</p>
                      </div>
                    </div>

                    {/* How to draft details */}
                    <div className="bg-slate-50/80 p-3.5 rounded-lg border border-slate-150 text-xs font-mono space-y-1.5 leading-relaxed">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">
                        How to Execute Guide & Templates:
                      </span>
                      <p className="text-slate-700 font-sans">{currentSelectedTool.fullGuide}</p>
                    </div>

                  </div>

                  {/* Actions to copy templates */}
                  <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-slate-400 font-mono">Action Authorized: Mary Joyce / OICs</span>
                    
                    <button
                      onClick={() => {
                        let sampleFormatText = '';
                        if (currentSelectedTool.id === 'jr') {
                          sampleFormatText = `### Depart Job Responsibility (JR) Template\n- Department: [Name, e.g. Partner Support]\n- Date Modified: 2026-06-11\n- Total active members: 4\n- Divisions of Labor:\n  1. Mary Doe - Client relations\n  2. Jane Doe (Resigned) - [RETAIN & HIGHLIGHT IN GREY] - Handed over to active roster\n  3. Bob Smith - Vercel hosting setup OIC`;
                        } else if (currentSelectedTool.id === 'work-plan') {
                          sampleFormatText = `### OGSA Work Plan Template\n- **O**bjectives (Qualitative descriptive): E.g., "Establish a zero-friction airport reception conduit to improve parent study travel confidence."\n- **G**oals (Quantitative numeric): E.g., "Conduct 12 safe group transfers with 0 lost bags."\n- **S**trategies (Phased steps): Option list of milestones.\n- **A**ction plan (Realistic timetable): Exact calendar list.`;
                        } else {
                          sampleFormatText = `### Dadi ${currentSelectedTool.name} Format Standard\n- Approved for WeDrive uploading workflows.\n- File must align with standard parameters before compliance approval.`;
                        }
                        handleCopyText(sampleFormatText, currentSelectedTool.id);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-500 text-[11px] px-3.5 py-2 rounded font-mono text-white flex items-center gap-1.5 transition active:scale-95"
                    >
                      {copiedId === currentSelectedTool.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied Format Draft</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="w-3.5 h-3.5" />
                          <span>Copy Standard Format</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </motion.div>
            )}

            {/* TAB 3: PARENT & CHILD ENGLISH CAMP GUIDE (COORDINATORS) */}
            {activeTab === 'camp' && (
              <motion.div
                key="camp-tab"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                            {/* Visual Header Block span */}
                <div className="col-span-12 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <h2 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
                    <Compass className="w-5 h-5 text-emerald-600" />
                    <span>Parent & Child English Camp Staff & Coordinator Guide</span>
                  </h2>
                  <p className="text-slate-650 text-xs mt-1 max-w-3xl leading-relaxed">
                    This part acts exclusively as an internal staff operations handbook (OICs, airport coordinators, tour leaders) rather than parent-facing marketing copies. Ensure all service workflows are respected.
                  </p>
                </div>

                {/* Left navigation categories (4 cols) */}
                <div className="col-span-12 lg:col-span-4 space-y-3">
                  <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono border-b border-slate-100 pb-2">
                      Operational Handbook Chapters
                    </h3>
                    
                    <div className="space-y-1.5 font-mono text-[11px] sm:text-xs">
                      {campGuideSections.map(sect => {
                        const isSelected = selectedCampId === sect.id;
                        return (
                          <div
                            key={sect.id}
                            onClick={() => setSelectedCampId(sect.id)}
                            className={`p-3 rounded-lg border cursor-pointer transition flex items-center justify-between transition-all ${
                              isSelected 
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-700 font-bold ring-2 ring-emerald-100' 
                                : 'bg-slate-50 border-slate-150 hover:bg-slate-100/70 text-slate-705'
                            }`}
                          >
                            <span className="truncate">{sect.title}</span>
                            <ChevronRight className={`w-4 h-4 transition shrink-0 ${isSelected ? 'text-emerald-700 translate-x-1 font-bold' : 'text-slate-400'}`} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic Currency conversion mock utility */}
                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
                    <div className="flex items-center gap-1.5 font-mono border-b border-slate-100 pb-2 text-emerald-600">
                      <TrendingUp className="w-4 h-4" />
                      <h4 className="text-xs font-bold uppercase tracking-wider">
                        Staff Foreign Exchange Calculator
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                      Dadi coordinates standard currency exchange inside SM City Clark for safe transactions. Feed USD to test estimates.
                    </p>

                    <div className="space-y-3 text-[11px] font-mono">
                      <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded border border-slate-150">
                        <div>
                          <label className="text-slate-500 block text-[9px] mb-0.5">amount (usd)</label>
                          <input 
                            type="number" 
                            value={exchangeUsdAmount} 
                            onChange={(e) => setExchangeUsdAmount(Math.abs(parseInt(e.target.value) || 0))}
                            className="bg-white text-slate-900 border border-slate-200 rounded p-1 w-full text-center focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-slate-500 block text-[9px] mb-0.5">clark exchange rate</label>
                          <input 
                            type="number" 
                            step="0.1"
                            value={exchangeRate} 
                            onChange={(e) => setExchangeRate(Math.abs(parseFloat(e.target.value) || 0))}
                            className="bg-white text-slate-900 border border-slate-200 rounded p-1 w-full text-center focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="bg-emerald-50 p-2.5 rounded border border-emerald-100 flex items-center justify-between text-xs text-slate-800 font-medium">
                        <span>Expected Peso payout:</span>
                        <strong className="text-emerald-700 font-bold font-mono text-sm">
                          ₱{(exchangeUsdAmount * exchangeRate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PHP
                        </strong>
                      </div>

                      <p className="text-[10px] text-slate-400 font-sans italic">
                        * Remind parents passport ID and clean, unmarked bills are required by SM Store tellers.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right side Detail Panel content (8 cols) */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                  
                  {/* Category Details Card */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    
                    <div className="border-b border-slate-100 pb-3">
                      <span className="text-[10px] text-emerald-600 font-bold uppercase font-mono">
                        Ops Chapter Viewport
                      </span>
                      <h3 className="text-xl font-bold font-display text-slate-900 mt-0.5">
                        {currentSelectedCamp.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono mt-1 leading-normal italic">
                        "For: {currentSelectedCamp.coordinatorRole}"
                      </p>
                    </div>

                    {/* Dynamic Rendering of details based on selecting */}
                    <div className="text-xs sm:text-sm leading-relaxed text-slate-800">
                      
                      {currentSelectedCamp.id === 'overview' && (
                        <div className="space-y-5">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider block mb-2">
                              Target Guest Personas Profile:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {currentSelectedCamp.details.profile.map((prof: any, idx: number) => (
                                <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-150">
                                  <strong className="text-slate-900 block font-display text-xs mb-1">
                                    {prof.label}
                                  </strong>
                                  <p className="text-[11px] text-slate-600 font-sans leading-normal">
                                    {prof.desc}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider block mb-2">
                              Why Clark, Pampanga stands as Suitable Base:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {currentSelectedCamp.details.clarkAdvantages.map((adv: any, idx: number) => (
                                <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-150">
                                  <strong className="text-emerald-700 block font-display text-xs mb-1">
                                    {adv.title}
                                  </strong>
                                  <p className="text-[11px] text-slate-700 font-sans leading-normal">
                                    {adv.value}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {currentSelectedCamp.id === 'pre-arrival' && (
                        <div className="space-y-3 font-mono text-xs">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Pre-Arrival Escalation Timelines & Actions:
                          </span>
                          
                          <div className="divide-y divide-slate-150 border border-slate-200 rounded-xl overflow-hidden">
                            {currentSelectedCamp.details.map((item: any, idx: number) => (
                              <div key={idx} className="p-3.5 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="space-y-0.5">
                                  <strong className="text-slate-905 font-display text-xs">{item.item}</strong>
                                  <p className="text-[11px] text-slate-500 font-sans">{item.note}</p>
                                </div>
                                <span className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded shrink-0 self-start sm:self-auto font-mono">
                                  {item.timing}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentSelectedCamp.id === 'arrival-decision' && (
                        <div className="space-y-3 font-mono text-xs">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                            Arrival-Day Choice Tree & Options:
                          </span>
                          
                          <div className="space-y-3 font-sans">
                            {currentSelectedCamp.details.map((opt: any, idx: number) => (
                              <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-505"></span>
                                  <strong className="text-slate-800 text-xs font-mono">{opt.scenario}</strong>
                                </div>
                                <p className="text-xs text-indigo-700 font-mono pl-3.5 leading-relaxed bg-white p-2.5 rounded border border-slate-150">
                                  {opt.decision}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="bg-blue-50/70 p-3.5 rounded-xl border border-blue-100 font-sans text-xs text-blue-800">
                            <strong>Recommended Default Action for Groups:</strong> Always prioritize <strong>Option A (SM Mall of Asia light stop + private transfer direct to Clark)</strong>. This provides immediate shelter, food access, restroom stops, and avoids travel exhaustion for small children.
                          </div>
                        </div>
                      )}

                      {currentSelectedCamp.id === 'souvenir' && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block mb-2">
                                Recommended Food Souvenirs:
                              </span>
                              <div className="space-y-2">
                                {currentSelectedCamp.details.food.map((fd: any, idx: number) => (
                                  <div key={idx} className="p-2.5 bg-slate-50 rounded border border-slate-150">
                                    <div className="flex items-center justify-between text-xs">
                                      <strong className="text-slate-900">{fd.name}</strong>
                                      <span className="text-[10px] text-slate-400 font-mono">Popular: {fd.scale}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 font-sans mt-0.5">{fd.tip}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block mb-2">
                                Recommended Non-Food Souvenirs:
                              </span>
                              <div className="space-y-2">
                                {currentSelectedCamp.details.nonFood.map((nf: any, idx: number) => (
                                  <div key={idx} className="p-2.5 bg-slate-50 rounded border border-slate-150">
                                    <div className="flex items-center justify-between text-xs">
                                      <strong className="text-slate-900">{nf.name}</strong>
                                      <span className="text-[10px] text-slate-400 font-mono">Popular: {nf.scale}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 font-sans mt-0.5">{nf.tip}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-rose-50 rounded border border-rose-100 text-rose-800 text-xs font-sans">
                            <strong>Baggage Compliance Reminder:</strong> {currentSelectedCamp.details.customsRules}
                          </div>
                        </div>
                      )}

                      {(currentSelectedCamp.id === 'airport-reception' || currentSelectedCamp.id === 'currency' || currentSelectedCamp.id === 'transfer' || currentSelectedCamp.id === 'safety') && (
                        <div className="space-y-2.5 font-mono">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                            Step-By-Step Coordinator Directives:
                          </span>
                          
                          {Array.isArray(currentSelectedCamp.details) ? (
                            <div className="space-y-2">
                              {currentSelectedCamp.details.map((step: any, idx: number) => (
                                <div key={idx} className="flex items-start gap-2.5 p-3 bg-slate-50 rounded border border-slate-150 text-xs">
                                  <span className="w-5 h-5 bg-white text-emerald-700 border border-slate-200 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">
                                    {idx + 1}
                                  </span>
                                  <div className="text-slate-705">
                                    {typeof step === 'string' ? (
                                      <p className="font-sans leading-normal">{step}</p>
                                    ) : (
                                      <div className="space-y-0.5">
                                        <strong className="text-slate-900 font-display">{step.step}</strong>
                                        <p className="text-slate-600 font-sans">{step.text}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="space-y-3 font-sans">
                              {currentSelectedCamp.details.essentials && (
                                <div className="space-y-2">
                                  {currentSelectedCamp.details.essentials.map((item: string, idx: number) => (
                                    <div key={idx} className="p-3 bg-slate-50 rounded border border-slate-150 text-xs flex items-start gap-2">
                                      <span className="text-slate-400 font-mono">*</span>
                                      <p className="text-slate-700 leading-normal">{item}</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                              
                              {currentSelectedCamp.details.standards && (
                                <div className="space-y-2">
                                  {currentSelectedCamp.details.standards.map((item: string, idx: number) => (
                                    <div key={idx} className="p-3 bg-slate-50 rounded border border-slate-150 text-xs flex items-start gap-2">
                                      <span className="w-2 h-2 rounded bg-emerald-500 shrink-0 mt-1.5"></span>
                                      <p className="text-slate-705 leading-normal">{item}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {currentSelectedCamp.details.backups && (
                                <p className="text-xs bg-slate-50 p-3 rounded border border-slate-150 italic text-slate-500 font-mono leading-normal">
                                  Backup Route Notes: {currentSelectedCamp.details.backups}
                                </p>
                              )}
                            </div>
                          )}

                        </div>
                      )}

                    </div>

                  </div>

                  {/* ESSENTIAL AUDIO VOICE WORKSTATION */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-5 h-5 text-indigo-600" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 font-display">
                            AI Voice Questions Workstation
                          </h3>
                        </div>
                      </div>
                      
                      {/* Filter Voice list */}
                      <select
                        value={voiceCategory}
                        onChange={(e) => setVoiceCategory(e.target.value)}
                        className="bg-white text-[11px] text-slate-700 border border-slate-200 p-1.5 rounded focus:outline-none focus:border-indigo-400 font-mono"
                      >
                        <option value="All">All Categories</option>
                        <option value="Airport Arrival">Airport Arrival</option>
                        <option value="Transportation">Transportation</option>
                        <option value="Hotel">Hotel</option>
                        <option value="Restaurant and Food">Restaurant and Food</option>
                        <option value="Shopping and Souvenirs">Shopping and Souvenirs</option>
                        <option value="Currency Exchange">Currency Exchange</option>
                        <option value="Parent-Child Camp">Parent-Child Camp</option>
                        <option value="Departure">Departure</option>
                      </select>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      International parents play these slow, clear phrases during their journey using a portable speaker. Select a question below and click <strong>"Play Voice"</strong> to trigger standard English voice synthesis.
                    </p>

                    {/* Speech Player animation overlay */}
                    {speakingText && (
                      <div className="bg-indigo-50 p-3 border border-indigo-100 rounded-xl flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-700">
                          <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></span>
                          <span>AI Synthesizer Speaking:</span>
                          <span className="text-slate-800 font-bold">"{speakingText}"</span>
                        </div>
                        <div className="flex gap-1 animate-pulse">
                          <span className="w-1.5 h-4 bg-indigo-500 rounded animate-bounce"></span>
                          <span className="w-1.5 h-6 bg-indigo-400 rounded animate-bounce delay-75"></span>
                          <span className="w-1.5 h-3 bg-indigo-600 rounded animate-bounce delay-150"></span>
                        </div>
                      </div>
                    )}

                    {/* Render matching voice lists */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                      {voiceQuestions
                        .filter(vq => voiceCategory === 'All' || vq.category === voiceCategory)
                        .map(vq => (
                          <div 
                            key={vq.id}
                            className="bg-slate-50 hover:bg-slate-100/80 p-3 rounded-lg border border-slate-150 transition flex items-center justify-between gap-3 text-xs shadow-2xs"
                          >
                            <div className="space-y-0.5">
                              <span className="text-[9px] text-slate-400 font-semibold uppercase block font-mono">
                                {vq.category}
                              </span>
                              <strong className="text-slate-800 block font-display leading-tight">{vq.english}</strong>
                              <span className="text-emerald-700 block font-mono text-[11px] mt-0.5">{vq.chinese}</span>
                            </div>

                            <button
                              onClick={() => handleSpeakQuestion(vq.english)}
                              className="p-2 bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-600 transition rounded-lg inline-flex items-center justify-center shrink-0 active:scale-95"
                              title="Play AI voice speech"
                            >
                              <Play className="w-3.5 h-3.5 fill-indigo-600" />
                            </button>
                          </div>
                      ))}
                    </div>

                  </div>

                </div>

              </motion.div>
            )}

            {/* TAB 4: STAFF CHECKING SCHEDULE & CALENDARS */}
            {activeTab === 'schedule' && (
              <motion.div
                key="schedule-tab"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-6 animate-fadeIn"
              >
                
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <h2 className="text-xl font-bold font-display text-slate-900 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    <span>Staff Checking Schedule Matrix</span>
                  </h2>
                  <p className="text-slate-605 text-xs mt-1 leading-relaxed max-w-4xl">
                    Our compliance matrix outlines exactly when each tool must be submitted and reviewed, ensuring a continuous feedback loop and avoiding administrative confusion. Print or reference this schedule regularly.
                  </p>
                </div>

                {/* Grid matrix database */}
                <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
                    <span className="font-bold text-slate-700 text-xs font-mono uppercase tracking-wider">
                      Routine Submission Timeline Directory
                    </span>
                    <span className="bg-blue-50 border border-blue-105 text-blue-700 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      Standard Check Schedule
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm font-sans border-collapse">
                      <thead>
                        <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-mono tracking-wider border-b border-slate-200">
                          <th className="p-3">Activity/Tool</th>
                          <th className="p-3">Assigned Checking Frequency</th>
                          <th className="p-3">Primary OIC Reviewer</th>
                          <th className="p-3">Required Submission Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[11px] sm:text-xs">
                        
                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Job Responsibility (JR)</td>
                          <td className="p-3"><span className="bg-purple-50 border border-purple-100 text-purple-700 px-2 py-0.5 rounded font-mono text-[10px] font-bold">MONTHLY</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">Mary Joyce (reviews on 1st)</td>
                          <td className="p-3 text-slate-650 font-sans">
                            OIC updates WeDrive files by the <strong>31st</strong>. Highlight resigned employees in grey; do not remove.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Weekly To-Do List</td>
                          <td className="p-3"><span className="bg-blue-50 border border-blue-100 text-blue-700 px-2 py-0.5 rounded font-mono text-[10px] font-bold">WEEKLY cycle</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">Department OIC (checks Fri afternoon)</td>
                          <td className="p-3 text-slate-650 font-sans">
                            OIC lists on Friday, distributes to GC on <strong>Mondays</strong>. Daily member updates; OICs push non-updates.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Work Calendar</td>
                          <td className="p-3"><span className="bg-amber-50 border border-amber-100 text-amber-700 px-2 py-0.5 rounded font-mono text-[10px] font-bold">DAILY logging</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">OIC reviews weekly; MJ conducts random month checks</td>
                          <td className="p-3 text-slate-650 font-sans">
                            Write descriptions daily. OICs audit comments every Friday. MJ checks 1-2 random employees monthly.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Work Plan (OGSA Drafts)</td>
                          <td className="p-3"><span className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-mono text-[10px] font-bold">MONTHLY cycle</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">Mary Joyce (reviews WeDrive by 5th)</td>
                          <td className="p-3 text-slate-650 font-sans">
                            Written on new project starts. Review/comment monthly by <strong>1st</strong> on WeDrive. Max 1-2 pages limit.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Monthly KPI Calculator</td>
                          <td className="p-3"><span className="bg-slate-50 border border-slate-150 text-slate-600 px-2 py-0.5 rounded font-mono text-[10px] font-bold">MONTHLY by 5th</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">OICs consolidate; MJ emails GM & COO</td>
                          <td className="p-3 text-slate-650 font-sans">
                            Hand in by <strong>5th</strong>. Maintain total accumulates and monthly updates. Use slashes inside null fields.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Work Reflections</td>
                          <td className="p-3"><span className="bg-slate-50 border border-slate-150 text-slate-600 px-2 py-0.5 rounded font-mono text-[10px] font-bold">MONTHLY by 5th</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">OICs review; MJ emails C-suite</td>
                          <td className="p-3 text-slate-650 font-sans">
                            Specific 1-page essay submit by the 5th. Detail bottlenecks and learning outcomes precisely.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Performance Evaluation</td>
                          <td className="p-3"><span className="bg-rose-50 border border-rose-100 text-rose-700 px-2 py-0.5 rounded font-mono text-[10px] font-bold">QUARTERLY</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">HR Department + OICs</td>
                          <td className="p-3 text-slate-650 font-sans">
                            Completed checkouts on <strong>April 10, July 10, Oct 10, Jan 10</strong>. Q2 and Q4 require 1-on-1 reviews.
                          </td>
                        </tr>

                        <tr className="hover:bg-slate-50/60 transition">
                          <td className="p-3 font-bold text-slate-800 font-mono">Goal Link Portal</td>
                          <td className="p-3"><span className="bg-slate-50 border border-slate-150 text-slate-600 px-2 py-0.5 rounded font-mono text-[10px] font-bold">ANYTIME updates</span></td>
                          <td className="p-3 font-mono text-indigo-600 font-semibold">Mary Joyce checks every Monday</td>
                          <td className="p-3 text-slate-650 font-sans">
                            Stakeholders fill dynamically. Project leaders update progress columns on <strong>Friday COB</strong>.
                          </td>
                        </tr>

                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Secondary printable summary tip box */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-start gap-3">
                  <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <strong className="text-slate-800 block font-display">Schedule Compliance Mandate:</strong>
                    <p className="text-slate-500 font-sans leading-relaxed">
                      All checking routines are cross-monitored. Mary Joyce presents monthly report cards regarding calendar and task list updates directly to the executive suite. Maintain calendar records strictly in real time.
                    </p>
                  </div>
                </div>

              </motion.div>
            )}

            {/* TAB 5: COMMON MISTAKES & FAQ */}
            {activeTab === 'mistakes' && (
              <motion.div
                key="mistakes-tab"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn"
              >
                
                {/* Visual Header Block span */}
                <div className="col-span-12 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <h2 className="text-xl font-bold font-display text-slate-900 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-rose-600" />
                    <span>Common Mistakes & Operations FAQ</span>
                  </h2>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed max-w-4xl">
                    Prevention of administrative formatting blunders saves hundreds of hours during consolidation weeks. Share these side-by-side correct formats with new coordinators and assistants.
                  </p>
                </div>

                {/* Left side Common Mistakes (7 cols) */}
                <div className="col-span-12 lg:col-span-7 space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-mono">
                    Common Mistakes to Avoid
                  </h3>

                  <div className="space-y-3 font-mono">
                    {commonMistakes.map(item => (
                      <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-slate-800 text-xs font-bold font-display">{item.tool}</span>
                          <span className="bg-rose-50 border border-rose-100 text-rose-700 text-[9px] font-bold px-2 py-0.5 rounded font-mono uppercase">
                            Audit Danger
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                          <div className="p-3 bg-rose-50/50 rounded border border-rose-100 space-y-1">
                            <span className="text-[10px] text-rose-600 font-bold uppercase font-mono block">
                              🚫 Wrong Way
                            </span>
                            <p className="text-slate-700 font-light">{item.mistake}</p>
                          </div>

                          <div className="p-3 bg-emerald-50/50 rounded border border-emerald-100 space-y-1">
                            <span className="text-[10px] text-emerald-700 font-bold uppercase font-mono block">
                              ✅ Correct Way / Dadi standard
                            </span>
                            <p className="text-slate-800 font-semibold">{item.correctWay}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side Operations FAQ (5 cols) */}
                <div className="col-span-12 lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <HelpCircle className="w-5 h-5 text-indigo-600" />
                    <h3 className="text-sm font-bold text-slate-800 font-display uppercase tracking-wider">
                      Operations FAQ Search
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Read corresponding instructions for platform variables and WeDrive check schedule. Use our indexing filter block below.
                  </p>

                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                    <input
                      type="text"
                      placeholder="Query FAQ keys or terms..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 text-xs border border-slate-200 rounded p-2.5 pl-9 text-slate-850 focus:outline-none focus:border-indigo-400"
                    />
                  </div>

                  {/* FAQ lists */}
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                    {faqItems
                      .filter(faq => faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((faq, idx) => (
                        <div key={idx} className="bg-slate-50 p-3.5 rounded-lg border border-slate-150 space-y-2 text-xs shadow-3xs">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-indigo-700 font-mono uppercase bg-indigo-50 border border-indigo-150 px-1.5 py-0.5 rounded">
                              {faq.category}
                            </span>
                          </div>
                          <strong className="text-slate-900 block font-display leading-tight">{faq.q}</strong>
                          <p className="text-slate-600 font-sans leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                  </div>

                </div>

              </motion.div>
            )}

            {/* TAB 6: 10 DOCUMENTS WE STILL NEED TO PREPARE */}
            {activeTab === 'prepChecklist' && (
              <motion.div
                key="prep-tab"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold font-display text-slate-900 flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-amber-500 animate-pulse" />
                        <span>Core Documents Left to Prepare Priority List</span>
                      </h2>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed max-w-4xl">
                        Dadi staff must prepare these remaining <strong>10 professional materials/assets</strong> prior to finalizing code deployment. Toggle completion statuses and log custom team notes below.
                      </p>
                    </div>

                    {/* Progress Badge */}
                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-center gap-4 shrink-0 font-mono text-xs shadow-3xs">
                      <div>
                        <span className="text-slate-400 block text-[9px]">Completed</span>
                        <strong className="text-emerald-700 text-sm">{totalCompletedPrep}/10</strong>
                      </div>
                      <div className="w-px h-8 bg-slate-200"></div>
                      <div>
                        <span className="text-slate-400 block text-[9px]">In Progress</span>
                        <strong className="text-amber-600 text-sm">{totalInProgressPrep}/10</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 10 Documents Checklist table representation - High Density standard */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-mono tracking-wider border-b border-slate-200">
                          <th className="p-3 text-center w-12">Pri</th>
                          <th className="p-3">Required Preparation File</th>
                          <th className="p-3">Engineering Significance (Why Needed)</th>
                          <th className="p-3">Preparation notes and actions</th>
                          <th className="p-3 text-center w-36">Toggle Progress</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[11px] sm:text-xs font-mono">
                        {localDocs.map(doc => {
                          const isComp = doc.status === 'Completed';
                          const isInPrg = doc.status === 'In Progress';
                          
                          return (
                            <tr key={doc.id} className="hover:bg-slate-50/50 transition">
                              
                              <td className="p-3 text-center border-r border-slate-100">
                                <span className="bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded text-[10px]">
                                  {doc.priority}
                                </span>
                              </td>

                              <td className="p-3 border-r border-slate-100 min-w-[200px]">
                                <strong className={`text-xs block ${isComp ? 'line-through text-slate-405 font-medium' : 'text-slate-800 font-bold'}`}>
                                  {doc.name}
                                </strong>
                                <span className="text-[10px] text-slate-400">Asset Ref #0{doc.id}</span>
                              </td>

                              <td className="p-3 border-r border-slate-100 text-slate-500 font-sans min-w-[220px] max-w-xs leading-relaxed text-[11px]">
                                {doc.whyNeeded}
                              </td>

                              <td className="p-3 border-r border-slate-100 min-w-[240px]">
                                <textarea
                                  value={docNotes[doc.id] || ''}
                                  onChange={(e) => handleDocNoteChange(doc.id, e.target.value)}
                                  placeholder="Type custom note e.g. Assigned OIC..."
                                  className="w-full h-11 p-1 bg-white border border-slate-200 rounded text-[11px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-100"
                                />
                              </td>

                              <td className="p-3 text-center font-mono">
                                <button
                                  onClick={() => handleToggleDocStatus(doc.id)}
                                  className={`w-full px-2.5 py-1.5 text-[10px] uppercase tracking-wider font-mono font-bold rounded-lg transition border active:scale-95 ${
                                    isComp ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                    isInPrg ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                    'bg-slate-50 text-slate-500 border-slate-200'
                                  }`}
                                >
                                  {doc.status}
                                </button>
                              </td>

                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Secure Vercel setup callout Box */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono shadow-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                      Platform deployment protect note:
                    </span>
                    <p className="text-slate-605 font-sans leading-relaxed">
                      Because these guides and reflections contain sensitive department targets, Vercel provides dynamic deployment parameters. Utilize <strong>IP restrictions or custom passwords</strong> to prevent access leakages to competitor platforms.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-slate-150 flex flex-col justify-center text-[10px]">
                    <span className="text-slate-400 block mb-1 uppercase font-bold">Vercel Config Reference Check:</span>
                    <span className="text-emerald-700 text-xs font-bold bg-emerald-50 border border-emerald-100 rounded px-1.5 py-0.5 w-fit">Deployment Protection: ACTIVE</span>
                    <span className="text-slate-500 font-sans mt-0.5 italic">Password Protect is fully configurable inside project dashboards.</span>
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </main>
      </div>

      {/* Dynamic Summary Footer Status - High Density Design Standard */}
      <footer className="bg-slate-950 border-t border-slate-800 py-3 px-6 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px]">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
            <span className="text-slate-400">
              Needs Prep: <strong className="font-bold text-white">{totalPendingPrep}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
            <span className="text-slate-400">
              In Progress: <strong className="font-bold text-white">{totalInProgressPrep}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
            <span className="text-slate-400">
              Completed Ready: <strong className="font-bold text-white">{totalCompletedPrep}</strong>
            </span>
          </div>
        </div>
        <div className="text-slate-500 italic">
          Last documentation audit checklist index: June 11, 2026 UTC
        </div>
      </footer>

      {/* Bottom Legal bar */}
      <footer className="bg-slate-950 border-t border-slate-900 py-4 px-6 text-center text-[10px] text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <span>Dadi Monitoring Guide, Parent & Child English Camp Guide Website • DADI COACH CORPORATION</span>
          <span>Internal Use Only • Deployment Protection recommended on Vercel plans</span>
        </div>
      </footer>

    </div>
  );
}
