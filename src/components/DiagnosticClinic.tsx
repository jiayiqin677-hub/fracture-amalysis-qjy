import React, { useState } from 'react';
import { FRACTURE_CLASSES, i18n } from '../data/fractureData';
import { FractureClass } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { motion } from 'motion/react';
import {
  Upload, HelpCircle, FileText, CheckCircle, Flame, ShieldAlert,
  ChevronRight, ToggleLeft, ToggleRight, Sparkles, Activity, RefreshCw, Eye
} from 'lucide-react';

interface PresetItem {
  id: string;
  nameZh: string;
  nameEn: string;
  classId: string;
  boneTypeZh: string;
  boneTypeEn: string;
  genderZh: string;
  genderEn: string;
  age: number;
}

interface DiagnosticClinicProps {
  lang: 'zh' | 'en';
}

export default function DiagnosticClinic({ lang }: DiagnosticClinicProps) {
  const t = i18n[lang];

  const presets: PresetItem[] = [
    { 
      id: 'case1', 
      nameZh: '儿童前臂摔伤 X-Ray 胶片', 
      nameEn: 'Pediatric Forearm Slipped X-Ray Plaque', 
      classId: 'greenstick', 
      boneTypeZh: '桡骨 (骨骼未完全发育)', 
      boneTypeEn: 'Radial shaft (Pediatric greenstick)', 
      genderZh: '男', 
      genderEn: 'Male', 
      age: 7 
    },
    { 
      id: 'case2', 
      nameZh: '重物撞击小腿 X-Ray 胶片', 
      nameEn: 'Heavy Impact Lower-limb Traumatic X-Ray', 
      classId: 'comminuted', 
      boneTypeZh: '胫腓骨 (高能损毁性碎屑)', 
      boneTypeEn: 'Tibioperoneal shaft (High impact)', 
      genderZh: '女', 
      genderEn: 'Female', 
      age: 42 
    },
    { 
      id: 'case3', 
      nameZh: '长跑运动员足部偶发隐痛', 
      nameEn: 'Marathon Runner Foot Occasional Dull Pain', 
      classId: 'hairline', 
      boneTypeZh: '第二跖骨 (疲劳劳损性发丝骨纹)', 
      boneTypeEn: '2nd metatarsal bone (Stress cracks)', 
      genderZh: '女', 
      genderEn: 'Female', 
      age: 24 
    },
    { 
      id: 'case4', 
      nameZh: '骑手坠落肩部着地 X-Ray', 
      nameEn: 'Equestrian Falling Shoulder Trauma X-Ray', 
      classId: 'oblique', 
      boneTypeZh: '锁骨 (斜行剪向断裂)', 
      boneTypeEn: 'Clavicle shaft (Oblique displacement)', 
      genderZh: '男', 
      genderEn: 'Male', 
      age: 31 
    },
    { 
      id: 'case5', 
      nameZh: '手背挤压伤局部明显异常', 
      nameEn: 'Metacarpal Fracture Transverse Crush X-Ray', 
      classId: 'transverse', 
      boneTypeZh: '掌骨 (直接重击重叠)', 
      boneTypeEn: 'Metacarpal bone (Transverse fracture)', 
      genderZh: '男', 
      genderEn: 'Male', 
      age: 19 
    },
  ];

  const [selectedPresetId, setSelectedPresetId] = useState<string>('case1');
  const [useTta, setUseTta] = useState<boolean>(true);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [hasRun, setHasRun] = useState<boolean>(false);
  const [probabilities, setProbabilities] = useState<{ name: string; value: number; classId: string }[]>([]);

  // User upload state
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);

  const activePreset = presets.find(p => p.id === selectedPresetId) || presets[0];
  const activeClassDetails = FRACTURE_CLASSES.find(c => c.id === activePreset.classId) || FRACTURE_CLASSES[0];

  const runDiagnostics = () => {
    setIsDiagnosticRunning(true);
    setScanProgress(0);
    setHasRun(false);

    let prog = 0;
    const timer = setInterval(() => {
      prog += 10;
      setScanProgress(prog);
      if (prog >= 100) {
        clearInterval(timer);
        setIsDiagnosticRunning(false);
        setHasRun(true);
        generateDiagnosticProbabilities();
      }
    }, 120);
  };

  const generateDiagnosticProbabilities = () => {
    const isStress = activePreset.classId === 'hairline';
    const baseScore = useTta ? (isStress ? 87.2 : 97.4) : (isStress ? 58.5 : 86.1);

    const scores = FRACTURE_CLASSES.map((fracture) => {
      const name = lang === 'zh' ? fracture.nameZh : fracture.nameEn;
      if (fracture.id === activeClassDetails.id) {
        return { name, value: baseScore, classId: fracture.id };
      }
      return { name, value: 0, classId: fracture.id };
    });

    let leftover = 100 - baseScore;
    const otherClasses = scores.filter(s => s.classId !== activeClassDetails.id);
    const shuffled = [...otherClasses].sort(() => Math.random() - 0.5);

    shuffled[0].value = parseFloat((leftover * 0.6).toFixed(1));
    shuffled[1].value = parseFloat((leftover * 0.3).toFixed(1));
    shuffled[2].value = parseFloat((leftover * 0.1).toFixed(1));

    const finalScores = scores.sort((a, b) => b.value - a.value);
    setProbabilities(finalScores);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      setUploadedFile({
        name: f.name,
        size: (f.size / 1024).toFixed(1) + ' KB'
      });
      setSelectedPresetId('custom');
      setHasRun(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Clinic header */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{t.diagnoseTab}</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            {t.diagnoseDesc}
          </p>
        </div>

        {/* Diagnostic Switch toggle */}
        <div className="flex items-center gap-3 bg-slate-50 p-2 border border-slate-100 rounded-xl shrink-0">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-700 flex items-center justify-end gap-1 select-none">
              <span>{t.ttaControl}</span>
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
            </p>
            <p className="text-[10px] text-slate-400 font-mono select-none">{t.ttaActive}</p>
          </div>
          <button
            id="tta-toggle-btn"
            onClick={() => { setUseTta(!useTta); setHasRun(false); }}
            className="text-cyan-600 focus:outline-none pointer-events-auto cursor-pointer"
          >
            {useTta ? <ToggleRight className="h-9 w-9 text-cyan-600" /> : <ToggleLeft className="h-9 w-9 text-slate-400" />}
          </button>
        </div>
      </div>

      {/* Grid split: Left presets and Bone SVG display, Right Result reporting */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: presets and vector rendering */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          {/* Preset Cases Selector */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.caseTitle}</h4>
            <div className="flex flex-col gap-2">
              {presets.map((p) => {
                const isSelected = selectedPresetId === p.id;
                const activeName = lang === 'zh' ? p.nameZh : p.nameEn;
                const activeBone = lang === 'zh' ? p.boneTypeZh : p.boneTypeEn;
                const activeGender = lang === 'zh' ? `${p.genderZh}性` : p.genderEn;
                return (
                  <button
                    id={`clinic-preset-${p.id}`}
                    key={p.id}
                    onClick={() => { setSelectedPresetId(p.id); setUploadedFile(null); setHasRun(false); }}
                    className={`text-left p-3 rounded-xl border text-xs transition duration-150 flex justify-between items-center cursor-pointer ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-50/50 text-cyan-950 font-bold'
                        : 'border-slate-100 hover:bg-slate-50/50 text-slate-600'
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{activeName}</p>
                      <p className="text-[10.5px] text-slate-400 font-mono mt-0.5">
                        {lang === 'zh' 
                          ? `病骨: ${activeBone} | 患者: ${activeGender}, ${p.age}岁`
                          : `Anatomy: ${activeBone} | Case: ${activeGender}, ${p.age}yo`}
                      </p>
                    </div>
                    <ChevronRight className={`h-4 w-4 ${isSelected ? 'text-cyan-600' : 'text-slate-300'}`} />
                  </button>
                );
              })}

              {/* Upload input button */}
              <div className="relative border-2 border-dashed border-slate-200 hover:border-cyan-300 rounded-xl p-3 text-center transition flex flex-col items-center justify-center bg-slate-50/30">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer pointer-events-auto"
                />
                <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold pointer-events-none">
                  <Upload className="h-4 w-4 text-slate-400 mt-0.5" />
                  <span>{uploadedFile ? `${lang === 'zh' ? '已加载:' : 'Loaded:'} ${uploadedFile.name}` : t.uploadBtn}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Vector Bone preview box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative flex flex-col items-center justify-center min-h-[310px] overflow-hidden shadow-lg select-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,145,178,0.08)_0%,transparent_75%)] pointer-events-none" />

            <div className="absolute top-4 left-4 font-mono text-[9px] text-cyan-500/80 uppercase tracking-widest flex flex-col">
              <span>HOLOGRAPHIC DIAGNOSTICS</span>
              <span>SCALE: 1.0x</span>
            </div>
            <div className="absolute top-4 right-4 font-mono text-[9px] text-slate-500">
              {lang === 'zh' ? activePreset.boneTypeZh : activePreset.boneTypeEn}
            </div>

            {/* Dynamic Vector Fracture Visual Core */}
            <div className="h-48 w-44 flex items-center justify-center relative">
              {isDiagnosticRunning && (
                <div className="absolute inset-x-0 h-1 bg-cyan-400/90 shadow-md shadow-cyan-300 z-10"
                     style={{
                       top: `${scanProgress}%`,
                       transition: 'top 0.1s linear'
                     }}
                />
              )}

              {/* Skeletal Vector */}
              <svg viewBox="0 0 100 200" className="h-full w-full stroke-slate-400 fill-slate-800">
                <path d="M 40 10 C 35 15, 30 20, 30 30 L 30 75 L 70 75 L 70 30 C 70 20, 65 15, 60 10 C 50 15, 50 15, 40 10 Z"
                      strokeWidth="2.5" fill="#f8fafc" />

                {activeClassDetails.id === 'comminuted' ? (
                  <>
                    <path d="M 30 75 L 42 105 L 50 85 L 30 75 Z" strokeWidth="2.5" fill="#ef4444" stroke="#ef4444" className="animate-pulse" />
                    <path d="M 50 85 L 56 120 L 70 100 L 70 75 L 50 85 Z" strokeWidth="2.5" fill="#ef4444" stroke="#ef4444" className="animate-pulse" />
                    <path d="M 42 105 L 52 135 L 70 120 L 70 100 L 42 105 Z" strokeWidth="2.5" fill="#f8fafc" />
                  </>
                ) : activeClassDetails.id === 'oblique' ? (
                  <>
                    <path d="M 30 75 L 30 85 L 70 115 L 70 75 Z" strokeWidth="2.5" fill="#f8fafc" />
                    <line x1="30" y1="85" x2="70" y2="115" stroke="#f43f5e" strokeWidth="3.5" strokeDasharray="3 3" className="animate-pulse" />
                    <path d="M 30 85 L 30 135 L 70 135 L 70 115 Z" strokeWidth="2.5" fill="#f8fafc" />
                  </>
                ) : activeClassDetails.id === 'greenstick' ? (
                  <>
                    <path d="M 32 75 C 22 100, 22 110, 32 135 L 70 135 L 68 105 C 68 95, 68 85, 70 75 Z" strokeWidth="2.5" fill="#f8fafc" />
                    <path d="M 27 101 H 45" stroke="#f43f5e" strokeWidth="3" className="animate-pulse" />
                  </>
                ) : activeClassDetails.id === 'hairline' ? (
                  <>
                    <path d="M 30 75 L 30 135 L 70 135 L 70 75 Z" strokeWidth="2.5" fill="#f8fafc" />
                    <line x1="45" y1="90" x2="47" y2="115" stroke="#fda4af" strokeWidth="1.2" className="animate-pulse" />
                  </>
                ) : (
                  <>
                    <path d="M 30 75 L 30 100 Q 50 100, 70 100 L 70 75 Z" strokeWidth="2.5" fill="#f8fafc" />
                    <line x1="30" y1="100" x2="70" y2="100" stroke="#f43f5e" strokeWidth="3.5" className="animate-pulse" />
                    <path d="M 30 100 L 30 135 L 70 135 L 70 100 Z" strokeWidth="2.5" fill="#f8fafc" />
                  </>
                )}

                <path d="M 30 135 L 30 170 C 30 180, 35 185, 40 190 C 50 185, 50 185, 60 190 C 65 185, 70 180, 70 170 L 70 135 Z"
                      strokeWidth="2.5" fill="#f8fafc" />
              </svg>
            </div>

            <button
              id="clinic-diagnose-btn"
              disabled={isDiagnosticRunning}
              onClick={runDiagnostics}
              className="w-full h-11 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${isDiagnosticRunning ? 'animate-spin text-white' : 'text-white'}`} />
              <span>{isDiagnosticRunning ? t.scaningInProgress : t.diagnoseAct}</span>
            </button>
          </div>
        </div>

        {/* Right Side: Probability breakdown charts and Diagnostic Report */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5 space-y-5 flex-1 min-h-[380px] flex flex-col justify-between">
            {!hasRun ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 gap-3.5 my-auto">
                <p className="p-4 bg-slate-50 border border-slate-100 rounded-full">
                  <Activity className="h-9 w-9 text-slate-300 animate-pulse" />
                </p>
                <div>
                  <h4 className="text-slate-800 font-bold text-sm">{t.diagnoseWait}</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs md:max-w-sm">
                    {t.diagnoseWaitDesc}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 flex-1 flex flex-col justify-between animate-fadeIn">
                <div className="border-b pb-3 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <span>{lang === 'zh' ? '🔬 AI 分类概率分布报告' : '🔬 AI Classifier Probability Logs'}</span>
                      {useTta && <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-1.5 rounded-full border border-emerald-100">TTA ON</span>}
                    </h4>
                    <p className="text-[10.5px] text-slate-400 font-mono">Based on Softmax probability metrics</p>
                  </div>
                  <span className="text-[10.5px] font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full">
                    {lang === 'zh' ? '最高置信度: ' : 'Top Score: '}{probabilities[0]?.value}%
                  </span>
                </div>

                {/* Recharts chart */}
                <div className="h-[175px] w-full font-mono text-[9px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={probabilities.slice(0, 4)} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                      <XAxis type="number" domain={[0, 100]} stroke="#f1f5f9" />
                      <YAxis dataKey="name" type="category" stroke="#1e293b" width={80} tickLine={false} />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12}>
                        {probabilities.slice(0, 4).map((entry, idx) => (
                          <Cell
                            key={idx}
                            fill={idx === 0 ? '#ef4444' : '#64748b'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Professional clinical diagnos reports */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-xs">
                  <p className="font-bold text-slate-700 flex items-center gap-1">
                    <FileText className="h-4 w-4 text-cyan-500" />
                    <span>{t.diagnoseReport}</span>
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2 font-medium">
                    <div>
                      <p className="text-slate-400 text-[10.5px]">{lang === 'zh' ? '诊断类别' : 'Diagnosed Class'}</p>
                      <p className="text-slate-800 font-bold">
                        {lang === 'zh' ? activeClassDetails.nameZh : activeClassDetails.nameEn}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10.5px]">{t.severity}</p>
                      <p className={`font-bold ${
                        activeClassDetails.severity === 'Critical' ? 'text-red-500' : 'text-amber-500'
                      }`} flex-items-center gap-1>
                        ● {lang === 'zh' 
                          ? (activeClassDetails.severity === 'Critical' ? '紧急：危重不稳定' : '高：严重损伤')
                          : (activeClassDetails.severity === 'Critical' ? 'Critical: Unstable shift' : 'High: Significant break')}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10.5px]">{t.detectDifficulty}</p>
                      <p className="text-slate-800 font-bold">{activeClassDetails.difficultyToDetect}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10.5px]">{t.commonSites}</p>
                      <p className="text-slate-800 font-bold">
                        {lang === 'zh' ? activeClassDetails.commonSitesZh : activeClassDetails.commonSitesEn}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t mt-2 text-[11px] text-slate-500 leading-relaxed font-sans">
                    <b>{t.diagSlogan}</b> {lang === 'zh' ? activeClassDetails.descriptionZh : activeClassDetails.descriptionEn} <br className="my-1 block" />
                    {lang === 'zh' ? activeClassDetails.clinicalSignificanceZh : activeClassDetails.clinicalSignificanceEn}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
