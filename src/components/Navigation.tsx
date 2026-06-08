import React from 'react';
import { Activity, ShieldCheck, Cpu, Code2, HeartPulse, Sparkles, Languages } from 'lucide-react';
import { i18n } from '../data/fractureData';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: 'zh' | 'en';
  setLang: (lang: 'zh' | 'en') => void;
}

export default function Navigation({ activeTab, setActiveTab, lang, setLang }: NavigationProps) {
  const t = i18n[lang];

  const navItems = [
    { id: 'learn', label: t.learnTab, icon: Cpu },
    { id: 'simulator', label: t.simulatorTab, icon: Activity },
    { id: 'clinic', label: t.clinicTab, icon: HeartPulse },
    { id: 'code', label: t.codeTab, icon: Code2 }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-600 to-sky-400 text-white shadow-md shadow-sky-100">
            <HeartPulse className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-[14px] sm:text-[15px] font-bold tracking-tight text-slate-800 flex items-center gap-1.5">
              {lang === 'zh' ? '骨科 AutoML 交互中心' : 'Bone AutoML Lab'}
              <span className="inline-flex items-center gap-0.5 rounded-full bg-cyan-50 px-1.5 py-0.5 text-[10px] font-medium text-cyan-600 border border-cyan-100">
                <Sparkles className="h-2.5 w-2.5" /> {lang === 'zh' ? '智能教导' : 'Tutor Class'}
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">PyTorch + Optuna HPO + TTA</p>
          </div>
        </div>

        {/* Tab Items */}
        <nav className="flex space-x-1 border border-slate-100 p-1 rounded-xl bg-slate-50/50">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-white text-cyan-600 shadow-sm border border-slate-100'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-cyan-500' : 'text-slate-400'}`} />
                <span className="hidden md:inline">{item.label}</span>
                <span className="md:hidden">
                  {item.id === 'learn' && (lang === 'zh' ? '课件' : 'Learn')}
                  {item.id === 'simulator' && (lang === 'zh' ? '沙盒' : 'HPO')}
                  {item.id === 'clinic' && (lang === 'zh' ? '诊断' : 'Clinic')}
                  {item.id === 'code' && (lang === 'zh' ? '源码' : 'Code')}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Global Multi-language Toggle & Environment status */}
        <div className="flex items-center gap-2.5">
          {/* Elegant Language Button */}
          <button
            id="lang-toggle-button"
            onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-all focus:outline-none"
            title={lang === 'zh' ? 'Switch to English' : '切换为中文'}
          >
            <Languages className="h-3.5 w-3.5 text-slate-400" />
            <span>{lang === 'zh' ? 'English' : '中文'}</span>
          </button>

          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-sky-100 bg-sky-50/50 px-2.5 py-1 text-[11px] font-mono text-cyan-700">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-500" />
            <span>{lang === 'zh' ? 'GPU 运行环境: 良好' : 'Colab GPU Ready'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
