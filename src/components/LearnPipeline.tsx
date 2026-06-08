import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TUTORIAL_STEPS_ZH, TUTORIAL_STEPS_EN, i18n } from '../data/fractureData';
import {
  FileCode, Layers, Play, Settings, Database, Cpu, CheckCircle2,
  ChevronRight, Sparkles, Wand2, Info, GraduationCap, Server
} from 'lucide-react';

interface LearnPipelineProps {
  lang: 'zh' | 'en';
}

export default function LearnPipeline({ lang }: LearnPipelineProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const steps = lang === 'zh' ? TUTORIAL_STEPS_ZH : TUTORIAL_STEPS_EN;
  const t = i18n[lang];

  // Mini simulator state for HPO Pruning concept inside teaching slides
  const [hpoList, setHpoList] = useState([
    { id: 1, lr: '3.4e-3', drop: '0.45', f1: '32.1%', status: 'Pruned', reasonEn: 'F1 mid-trend under limit', reasonZh: 'F1中值评估过低强制裁撤' },
    { id: 2, lr: '1.2e-4', drop: '0.22', f1: '81.4%', status: 'Complete', reasonEn: 'High-performing candidate', reasonZh: '优等候选参数' },
    { id: 3, lr: '9.8e-3', drop: '0.15', f1: '11.5%', status: 'Pruned', reasonEn: 'Gradient exploded instantly', reasonZh: '梯度极易瞬时暴涨' },
    { id: 4, lr: '4.5e-4', drop: '0.31', f1: '78.9%', status: 'Complete', reasonEn: 'Decent validation accuracy', reasonZh: '高诊断度对齐' },
    { id: 5, lr: '1.2e-5', drop: '0.49', f1: '25.6%', status: 'Pruned', reasonEn: 'Learning rate too slow', reasonZh: '步调极慢中途丢弃' },
  ]);

  const [tpeStep, setTpeStep] = useState(0);

  const triggerTpeStep = () => {
    setTpeStep((prev) => (prev + 1) % 4);
  };

  return (
    <div className="space-y-6">
      {/* High-level Concept intro banner */}
      <div className="rounded-2xl bg-gradient-to-r from-cyan-50 to-sky-100 p-6 md:p-8 border border-sky-200">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800">
              <GraduationCap className="h-3.5 w-3.5" /> {lang === 'zh' ? '骨科 AI 智能教程' : 'Orthopedics AI Classroom'}
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800">
              {lang === 'zh' ? '10分类骨折检测 AutoML 模型演练大纲' : '10-Class Fracture Detection AutoML Study Map'}
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              {lang === 'zh' 
                ? '如何用最聪明的超参算法，免去工程师盲目试错？我们将您提供的 Colab Python 代码高度凝练成以下 5 个傻瓜式实战知识卡片，带你瞬间吃透现代医疗深度学习的主流秘笈！' 
                : 'How can you run smartest search routines to bypass random testing loops? We synthesized your Google Colab Python file into 5 interactive knowledge capsules to highlight premium diagnostic components.'}
            </p>
          </div>
          <div className="p-4 bg-white/80 backdrop-blur rounded-xl border border-white/60 shadow-sm flex items-center gap-3">
            <Server className="h-10 w-10 text-cyan-600" />
            <div>
              <p className="text-xs font-semibold text-slate-500">{t.teachTarget}</p>
              <p className="text-sm font-bold text-slate-800">{t.teachTargetNote}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress timeline navigation tracker */}
      <div className="grid grid-cols-5 gap-2 md:gap-4">
        {steps.map((step, idx) => {
          const isActive = idx === activeStepIdx;
          const isPassed = idx < activeStepIdx;
          const isZh = lang === 'zh';
          return (
            <button
              id={`learn-step-${idx}`}
              key={step.id}
              onClick={() => setActiveStepIdx(idx)}
              className={`relative flex flex-col items-center text-center p-3 sm:p-4 rounded-xl border transition-all text-xs focus:outline-none ${
                isActive
                  ? 'border-cyan-300 bg-cyan-50/50 shadow-md ring-2 ring-cyan-400/20'
                  : 'border-slate-100 bg-white hover:bg-slate-50'
              }`}
            >
              <div
                className={`mb-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-cyan-600 text-white'
                    : isPassed
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {idx + 1}
              </div>
              <span className={`font-semibold truncate w-full hidden sm:block ${isActive ? 'text-cyan-700' : 'text-slate-500'}`}>
                {step.title.includes('：') ? step.title.split('：')[1] : step.title.split(': ')[1] || step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main content split view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side Slide Deck info */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-500 font-mono">
                Slide 0{activeStepIdx + 1} / 05
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
              <span className="text-xs font-semibold text-slate-400">
                {lang === 'zh' ? '骨折 AutoML 实操' : 'AutoML Pipeline'}
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-800">
              {steps[activeStepIdx].title}
            </h3>

            <div className="p-4 bg-slate-50/50 rounded-xl text-slate-600 text-sm leading-relaxed border border-slate-100 whitespace-pre-line">
              {steps[activeStepIdx].desc}
            </div>

            {/* Golden Tips box */}
            <div className="flex gap-3 bg-amber-50/50 border border-amber-100 rounded-xl p-4">
              <Info className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                  💡 {lang === 'zh' ? '傻瓜大白话教案 / Instructor Gold Note:' : 'Instructor Core Note:'}
                </p>
                <p className="text-xs text-amber-700 font-medium mt-1">
                  {steps[activeStepIdx].tips}
                </p>
              </div>
            </div>
          </div>

          {/* Nav buttons */}
          <div className="flex justify-between items-center pt-2 border-t border-slate-50">
            <button
              id="learn-prev-btn"
              disabled={activeStepIdx === 0}
              onClick={() => setActiveStepIdx((p) => p - 1)}
              className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 disabled:opacity-30 border border-slate-200 rounded-lg hover:bg-slate-50 transition"
            >
              {t.back}
            </button>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeStepIdx ? 'w-4 bg-cyan-500' : 'w-1.5 bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <button
              id="learn-next-btn"
              disabled={activeStepIdx === 4}
              onClick={() => setActiveStepIdx((p) => p + 1)}
              className="px-4 py-2 text-xs font-bold bg-cyan-600 hover:bg-cyan-700 text-white disabled:opacity-30 rounded-lg shadow-sm flex items-center gap-1 transition"
            >
              {t.next}
            </button>
          </div>
        </div>

        {/* Right Side Visual Explainer Playground (Step specific interactive demos) */}
        <div className="lg:col-span-5 bg-slate-50/60 rounded-2xl border border-slate-100 p-6 flex flex-col justify-center min-h-[365px]">
          {/* STEP 1: Setup Demo (SSD Copier concept) */}
          {activeStepIdx === 0 && (
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">
                {lang === 'zh' ? '📊 数据读取流水线：云盘 vs 本地SSD 缓存' : '📊 Loading Latency: Google Drive vs Local Cache'}
              </h4>

              <div className="space-y-4">
                {/* Drive loading slow */}
                <div className="bg-white p-3.5 rounded-xl border border-red-100 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-red-600 flex items-center gap-1">
                      {lang === 'zh' ? '💔 方案.A: 直接连接 Drive (未复制)' : '💔 Plan A: Uncached Cloud Storage'}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-red-500">
                      {lang === 'zh' ? '读取延迟: 520ms / 张' : 'Latency: 520ms / img'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      className="bg-red-400 h-full w-[20%]"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    {lang === 'zh' 
                      ? '网络开销极大，每一轮训练都要等线程打捞，显卡芯片（T4）经常处在 5% 利用率的“吃饱等饿”状态。'
                      : 'Severe latency overhead. High-performance GPUs are frequently starved during back-propagation queues.'}
                  </p>
                </div>

                {/* Local Copy speed */}
                <div className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      {lang === 'zh' ? '💚 方案.B: shutil.copytree 缓存至 SSD' : '💚 Plan B: shutil Cached to Host SSD'}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-500">
                      {lang === 'zh' ? '读取延迟: 0.12ms / 张' : 'Latency: 0.12ms / img'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ x: ['-20%', '130%'] }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                      className="bg-emerald-500 h-full w-[35%]"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    <strong>Colab SSD Caching:</strong> {lang === 'zh' 
                      ? '提前复制至 `/content/bone_data`！GPU 享受 98% 满载饱和，2秒读取整个 Batch。'
                      : 'Extracted directory locally. Shuttles images in microseconds, boosting GPU utilization rate to ~98%.'}
                  </p>
                </div>
              </div>

              <div className="text-center rounded-lg bg-cyan-50 border border-cyan-100/50 p-2 text-[11px] text-cyan-800 font-semibold">
                {lang === 'zh' 
                  ? '🏁 多重路径自动兼容：代码会在 drive 根盘全自动查找，寻找最佳位置。' 
                  : '🏁 Compliant Caching Code: Scans subdirectories to safeguard proper loading.'}
              </div>
            </div>
          )}

          {/* STEP 2: Optuna HPO Concept */}
          {activeStepIdx === 1 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {lang === 'zh' ? '🔬 Optuna 聪明修剪 (Pruning) 动态推演' : '🔬 Optuna Smart Pruner Simulation'}
                </h4>
                <button
                  id="hpo-phase-btn"
                  onClick={triggerTpeStep}
                  className="px-2 py-1 text-[11px] font-bold text-white bg-cyan-600 hover:bg-cyan-700 rounded shadow-sm flex items-center gap-1 transition"
                >
                  <Wand2 className="h-3 w-3" /> {lang === 'zh' ? '下一阶' : 'Next Cycle'}
                </button>
              </div>

              {/* TPE explanation cards */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm">
                <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1">
                  <span>{lang === 'zh' ? 'TPE 动态寻优核心：' : 'MedianPruning Phase: '}</span>
                  {tpeStep === 0 && <span className="text-cyan-600">{lang === 'zh' ? '1. 平均随机撒点' : '1. Exploration trials'}</span>}
                  {tpeStep === 1 && <span className="text-amber-600">{lang === 'zh' ? '2. 自适应高斯核逼近' : '2. Bayesian Regression mapping'}</span>}
                  {tpeStep === 2 && <span className="text-red-500">{lang === 'zh' ? '3. 差生前两轮直接修剪' : '3. Early cutoff pruning'}</span>}
                  {tpeStep === 3 && <span className="text-emerald-600">{lang === 'zh' ? '4. 逼近全局 F1 最优点' : '4. Convergence on Peak F1 score'}</span>}
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {tpeStep === 0 && (lang === 'zh' 
                    ? 'Optuna 首先设定搜索空间，如学习率在 1e-5 至 3e-3。一开始随机探索建立基准成绩。'
                    : 'Optuna sets log-coordinate bounds (LR, weight_decay). Initial seeds map the baseline landscape.')}
                  {tpeStep === 1 && (lang === 'zh' 
                    ? '有了基准后，TPE 会将成绩好的与差的划分为两个概率模型，往“好学生概率高”的方向增加抽样点。'
                    : 'Subsequent trials use Parzen Estimators to formulate dynamic probability density curves.')}
                  {tpeStep === 2 && (lang === 'zh' 
                    ? 'MedianPruner 启动！发现 Trial 3 第二轮 validation F1 仅有11.5%，远低于历史中位数目标，当即予以修剪，从而节省了后续80%的训练时间！'
                    : 'MedianPruner activates! If a learning curve drops beneath the run median, it is terminated, reserving compute.')}
                  {tpeStep === 3 && (lang === 'zh' 
                    ? '寻得黄金平衡：SwinV2 对应 lr=4.5e-4 最佳！大半时间被用于挖掘真正高优解。'
                    : 'Optuna successfully locks peak settings: SwinV2 + lr=4.5e-4 converges to highest accuracy.')}
                </p>
              </div>

              {/* Trial space box mock */}
              <div className="space-y-1 bg-slate-900 border border-slate-800 p-3 rounded-xl font-mono text-[9px] text-slate-300">
                <div className="text-xs text-slate-400 border-b border-slate-800 pb-1.5 flex justify-between font-sans">
                  <span>{lang === 'zh' ? '🧪 实验组修剪状态' : '🧪 Simulated Trials Sandbox'}</span>
                  <span className="text-cyan-400">TPE ACTIVE</span>
                </div>
                {hpoList.map((trial) => (
                  <div key={trial.id} className="flex justify-between items-center py-1 border-b border-slate-900 last:border-0 font-mono">
                    <span className="text-slate-500">Trial #{trial.id}</span>
                    <span className="text-cyan-400">lr={trial.lr}</span>
                    <span className="text-purple-400">drop={trial.drop}</span>
                    <span className={`font-semibold px-2 py-0.5 rounded text-[8px] ${
                      trial.status === 'Complete' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
                    }`}>
                      {trial.status} - {trial.f1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Unfreeze Backbone/OneCycleLR */}
          {activeStepIdx === 2 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">
                {lang === 'zh' ? '🎯 逐步“融化”冻结与单周期学习率走势' : '🎯 Stepwise Unfreezing & OneCycle Curve'}
              </h4>

              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
                <div className="flex justify-between text-xs font-semibold text-slate-500 border-b pb-2">
                  <span>{lang === 'zh' ? '神经网络状态与受训度' : 'Neural Parameters'}</span>
                  <span>{lang === 'zh' ? '冻结解锁线' : 'Freezing Boundaries'}</span>
                </div>

                {/* Backbone Representation */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-600">Classifier Head</span>
                    <span className="text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">100% Back-prop</span>
                  </div>
                  <div className="w-full bg-emerald-100 h-2.5 rounded-full" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-600">Spine/Backbone Blocks</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        {lang === 'zh' ? '第 4 轮解冻 unfreeze_backbone' : 'Unfrozen at Epoch 4'}
                      </span>
                    </div>
                    <span className="text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded text-[10px]">{lang === 'zh' ? '自适应精细调' : 'Fine-tuning core'}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden relative">
                    <motion.div
                      animate={{ width: ['0%', '100%'] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="bg-cyan-500 h-full"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold opacity-60">
                    <span className="text-slate-600">Shallow Input Layer</span>
                    <span className="text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded text-[10px]">{lang === 'zh' ? '全冻结 (不跑梯度)' : 'Fully Frozen'}</span>
                  </div>
                  <div className="w-full bg-amber-100/40 h-2.5 rounded-full" />
                </div>
              </div>

              <div className="text-[11px] text-slate-500 leading-relaxed bg-amber-50/40 p-3 rounded-lg border border-amber-100/40">
                <strong>OneCycleLR:</strong> {lang === 'zh' 
                  ? '就像汽车弹射起步。起步时由小向大冲，达到峰值彻底更新无意义惯性参数，后期呈余弦圆滑下降逼近极限。'
                  : 'Triggers a temporary high momentum push to escape local minima, then smoothly decays to an absolute crawl.'}
              </div>
            </div>
          )}

          {/* STEP 4: Ensemble model voting */}
          {activeStepIdx === 3 && (
            <div className="space-y-4 text-center">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                {lang === 'zh' ? '🧩 异构融合 (Heterogeneous Ensemble) 现场唱票模拟' : '🧩 Heterogeneous Ensemble Matrix'}
              </h4>

              <div className="grid grid-cols-3 gap-2.5">
                {/* Model A */}
                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <p className="text-[10px] font-mono text-cyan-600 font-bold">ConvNeXtV2</p>
                  <p className="text-sm font-black text-slate-700 mt-1">
                    {lang === 'zh' ? '横行 55%' : 'Transverse 55%'}
                  </p>
                  <p className="text-[9px] text-slate-400">
                    {lang === 'zh' ? '抓取骨质整齐边缘' : 'Sharp border tracking'}
                  </p>
                </div>

                {/* Model B */}
                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <p className="text-[10px] font-mono text-purple-600 font-bold">SwinV2</p>
                  <p className="text-sm font-black text-slate-700 mt-1">
                    {lang === 'zh' ? '横行 65%' : 'Transverse 65%'}
                  </p>
                  <p className="text-[9px] text-slate-400">
                    {lang === 'zh' ? '对齐滑窗无位移' : 'Shifted window grid'}
                  </p>
                </div>

                {/* Model C */}
                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <p className="text-[10px] font-mono text-amber-600 font-bold">MaxViT</p>
                  <p className="text-sm font-black text-slate-700 mt-1">
                    {lang === 'zh' ? '撕脱 40%' : 'Avulsion 40%'}
                  </p>
                  <p className="text-[9px] text-slate-400">
                    {lang === 'zh' ? '整合多层稀疏分布' : 'Sparse block detail'}
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl text-white text-left font-mono text-[10px] space-y-1.5 shadow-md">
                <p className="text-cyan-400 font-sans font-bold">🗳️ {lang === 'zh' ? '集成决策器 (Mean Prob Ensembler):' : 'Integrated Averaging Ensemble Box:'}</p>
                <div className="flex justify-between border-b border-slate-800 pb-1 font-mono">
                  <span>{lang === 'zh' ? '横行骨折：(55% + 65% + 35%) / 3' : 'Transverse: (55% + 65% + 35%) / 3'}</span>
                  <span className="text-emerald-400">→ {lang === 'zh' ? '🏆 判定为 51.7%（最高）' : '🏆 Selected: 51.7%'}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-mono">
                  <span>{lang === 'zh' ? '撕脱骨折：(20% + 15% + 40%) / 3' : 'Avulsion: (20% + 15% + 40%) / 3'}</span>
                  <span>→ 25.0%</span>
                </div>
                <p className="text-[9px] text-slate-400 font-sans pt-1">
                  {lang === 'zh' 
                    ? '通过 3 种在结构上各具特色的模型联合唱票，剔除由于局部光影不佳产生的单一算法误诊。' 
                    : 'Binds three distinct network biases together, avoiding clinical blindspots.'}
                </p>
              </div>
            </div>
          )}

          {/* STEP 5: Test Time Augmentation (TTA) */}
          {activeStepIdx === 4 && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">
                {lang === 'zh' ? '🔍 测试时增强 (TTA) 影像变形矩阵效果' : '🔍 Test-Time Augmentation (TTA) Matrix'}
              </h4>

              {/* Grid of TTA images */}
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-white p-1 rounded border border-slate-200 text-center">
                  <div className="h-10 bg-slate-100 flex items-center justify-center rounded">
                    <span className="text-[11px] font-bold text-slate-700">X-Ray</span>
                  </div>
                  <span className="text-[9px] text-slate-400">{lang === 'zh' ? '1. 原图' : '1. Raw'}</span>
                </div>

                <div className="bg-white p-1 rounded border border-slate-200 text-center">
                  <div className="h-10 bg-slate-100 flex items-center justify-center rounded scale-x-[-1]">
                    <span className="text-[11px] font-bold text-slate-700">X-Ray</span>
                  </div>
                  <span className="text-[9px] text-slate-400">{lang === 'zh' ? '2. 镜像' : '2. Mirror'}</span>
                </div>

                <div className="bg-white p-1 rounded border border-slate-200 text-center">
                  <div className="h-10 bg-slate-100 flex items-center justify-center rounded scale-110">
                    <span className="text-[10px] font-bold text-slate-700">X-Ray</span>
                  </div>
                  <span className="text-[9px] text-slate-400">{lang === 'zh' ? '3. 裁缩' : '3. Scale'}</span>
                </div>

                <div className="bg-white p-1 rounded border border-slate-200 text-center">
                  <div className="h-10 bg-slate-100 flex items-center justify-center rounded rotate-12">
                    <span className="text-[11px] font-bold text-slate-700">X-Ray</span>
                  </div>
                  <span className="text-[9px] text-slate-400">{lang === 'zh' ? '4. 旋摆' : '4. Rotate'}</span>
                </div>
              </div>

              <div className="p-3 bg-white border border-slate-100 shadow-sm rounded-xl">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                  <p className="text-xs font-bold text-slate-700">
                    {lang === 'zh' ? '5 次诊断均值投票 (TTA Mean Inference)' : '5x Geometric Inference Passes'}
                  </p>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed text-slate-500">
                  {lang === 'zh' 
                    ? '在医疗深度诊断中，由于光线或机器位置不同常常产生伪影干扰。TTA 通过物理姿态重采样，极大地抹除毛糙伪点危害。' 
                    : 'Aroma and device variations can inject noise. TTA averages predictions over 5 affine views to insulate classifications.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
