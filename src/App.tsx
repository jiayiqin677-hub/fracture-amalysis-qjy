import React, { useState } from 'react';
import Navigation from './components/Navigation';
import LearnPipeline from './components/LearnPipeline';
import TrainingSimulator from './components/TrainingSimulator';
import DiagnosticClinic from './components/DiagnosticClinic';
import CodeDissector from './components/CodeDissector';
import { GraduationCap, Sparkles, Server, Cpu } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab ] = useState<string>('learn');
  const [lang, setLang] = useState<'zh' | 'en'>('zh');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      {/* Top sticky navigation bar container */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} setLang={setLang} />

      {/* Primary interactive workstation canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div id="workspace-core">
          {activeTab === 'learn' && <LearnPipeline lang={lang} />}
          {activeTab === 'simulator' && <TrainingSimulator lang={lang} />}
          {activeTab === 'clinic' && <DiagnosticClinic lang={lang} />}
          {activeTab === 'code' && <CodeDissector lang={lang} />}
        </div>
      </main>

      {/* Elegant footnoting credit */}
      <footer className="w-full border-t border-slate-100 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-xs font-semibold text-slate-500 font-mono">
              Bone Break Classification AutoML Lab Studio © 2026
            </p>
            <p className="text-[10px] text-slate-400 mt-1 select-none">
              Designed as a premium medical deep-learning walk-through and hyperparameter optimization tutor.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono bg-slate-50 border px-3 py-1 rounded-lg">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Local Environment Status: Sandbox Complete</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
