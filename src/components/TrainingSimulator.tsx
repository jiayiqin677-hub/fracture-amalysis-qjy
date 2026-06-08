import React, { useState, useEffect, useRef } from 'react';
import { MODEL_CATALOG, i18n } from '../data/fractureData';
import { SimulatedEpoch, OptunaTrial, SimulationParams } from '../types';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend
} from 'recharts';
import {
  Play, RotateCcw, Cpu, Table, Sliders, LineChart, HelpCircle,
  TrendingUp, Terminal, Settings2, Info, ChevronRight, Activity, Zap
} from 'lucide-react';

interface TrainingSimulatorProps {
  lang: 'zh' | 'en';
}

export default function TrainingSimulator({ lang }: TrainingSimulatorProps) {
  const t = i18n[lang];

  const [params, setParams] = useState<SimulationParams>({
    modelName: MODEL_CATALOG[0].name,
    lrHead: 1.5e-3,
    lrBackbone: 4.5e-5,
    dropout: 0.3,
    mixupAlpha: 0.2,
    focalGamma: 1.5,
    labelSmoothing: 0.1,
    weightDecay: 1e-4,
    patience: 5,
    useEma: true,
    totalEpochs: 15,
  });

  const [activeTab, setActiveTab ] = useState<'chart' | 'trials' | 'logs'>('chart');
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [epochsData, setEpochsData] = useState<SimulatedEpoch[]>([]);
  const [trialsData, setTrialsData] = useState<OptunaTrial[]>([]);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'warn' | 'error'; textZh: string; textEn: string } | null>(null);

  const logsEndRef = useRef<HTMLDivElement>(null);

  // Scroll mock terminal logs to bottom
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  // Selected candidate object
  const selectedModel = MODEL_CATALOG.find(m => m.name === params.modelName) || MODEL_CATALOG[0];

  // Helper to generate dynamic training results based on inputs
  const runSimulationStep = (epoch: number) => {
    let baseCapacity = 0.88; // Max achievable baseline
    if (selectedModel.type === 'Transformer') baseCapacity = 0.91;
    if (selectedModel.type === 'Hybrid') baseCapacity = 0.93;

    let penalty = 0;

    // lrHead penalty
    if (params.lrHead > 2.5e-3) penalty += 0.08 * (params.lrHead / 2.5e-3);
    if (params.lrHead < 5e-4) penalty += 0.05 * (5e-4 / params.lrHead);

    // lrBackbone penalty
    if (params.lrBackbone > 8e-5) penalty += 0.06;
    if (params.lrBackbone < 1e-5) penalty += 0.04;

    // mixup penalty
    if (params.mixupAlpha > 0.35) penalty += 0.05;
    if (params.mixupAlpha === 0) penalty += 0.03;

    // dropout safety
    if (params.dropout < 0.15) penalty += 0.04;
    if (params.dropout > 0.45) penalty += 0.05;

    const maxAcc = Math.max(0.4, baseCapacity - penalty);
    const isPhase1 = epoch <= 4;
    let valAccScore = 0;
    let trainLossScore = 0;

    if (isPhase1) {
      const progress = epoch / 4;
      valAccScore = 0.45 + (maxAcc * 0.7 - 0.45) * progress;
      trainLossScore = 1.8 - progress * 0.8;
    } else {
      const progress = (epoch - 4) / (params.totalEpochs - 4);
      const earlyClimb = Math.sin(progress * Math.PI / 2);
      valAccScore = maxAcc * 0.7 + (maxAcc * 0.3) * earlyClimb + (Math.random() * 0.012 - 0.006);
      trainLossScore = 1.0 - (1.0 - 0.12) * earlyClimb + (Math.random() * 0.03);
    }

    valAccScore = Math.min(0.985, Math.max(0.1, valAccScore));
    trainLossScore = Math.max(0.04, trainLossScore);

    const macroF1 = valAccScore * 100 - (2.5 + Math.random() * 2);

    return {
      epoch,
      phase: isPhase1 ? 1 : 2,
      trainLoss: parseFloat(trainLossScore.toFixed(3)),
      valLoss: parseFloat((trainLossScore * 1.15 + (epoch > 8 ? 0.05 : 0)).toFixed(3)),
      valAcc: parseFloat((valAccScore * 100).toFixed(1)),
      valF1: parseFloat(macroF1.toFixed(1)),
      valF1Ema: params.useEma && epoch > 4 ? parseFloat((macroF1 + 1.25 + Math.random() * 0.4).toFixed(1)) : undefined,
    } as SimulatedEpoch;
  };

  const startTraining = () => {
    setIsTraining(true);
    setCurrentEpoch(0);
    setEpochsData([]);
    setConsoleLogs([]);
    setFeedbackMsg(null);

    // Seed trials data
    const initialTrials: OptunaTrial[] = [
      { trialNum: 0, modelLabel: 'ConvNeXtV2-Nano', params: { lrHead: '2.5e-3', dropout: 0.2, mixup: 0.1, gamma: 1.0 }, score: 81.2, status: 'Complete' },
      { trialNum: 1, modelLabel: 'EffNetV2-RW-S', params: { lrHead: '9.0e-3', dropout: 0.4, mixup: 0.3, gamma: 2.5 }, score: 32.5, status: 'Pruned' },
      { trialNum: 2, modelLabel: 'SwinV2-Tiny', params: { lrHead: '5.0e-4', dropout: 0.1, mixup: 0.0, gamma: 1.5 }, score: 84.1, status: 'Complete' },
      { trialNum: 3, modelLabel: 'TinyViT-21M', params: { lrHead: '8.0e-5', dropout: 0.5, mixup: 0.4, gamma: 2.0 }, score: 55.1, status: 'Pruned' },
    ];
    setTrialsData(initialTrials);

    addLog('📂 [SSD Copier] Copying Google Drive datasets locally...');
    addLog('💬 [Data Loader] Split validation logs: Train 6,482 images | Validation 1,620 images.');
    addLog(`🎨 [Transforms] Image size: ${selectedModel.imgSize}px. Geometric flips & RandErasing active.`);
    addLog(`🧠 [Model Setup] Instantiating "${selectedModel.name}" backbone.`);
    addLog('🔒 [Model Freeze] Locked feature parameters. Preparing 10 class classification heads...');
    addLog(`🔥 [Optimizer] AdamW head-optim configured. head_lr = ${params.lrHead.toExponential(1)}.`);
  };

  const addLog = (msg: string) => {
    setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // Simulation tick loop
  useEffect(() => {
    if (!isTraining) return;

    const interval = setTimeout(() => {
      const nextEpoch = currentEpoch + 1;

      if (nextEpoch > params.totalEpochs) {
        setIsTraining(false);
        finishTrainingSimulation();
        return;
      }

      setCurrentEpoch(nextEpoch);
      const stepResult = runSimulationStep(nextEpoch);

      setEpochsData(prev => [...prev, stepResult]);

      const phaseStr = stepResult.phase === 1 
        ? (lang === 'zh' ? '阶段 1 (锁定骨干微调分类头)' : 'Phase 1 (Backbone frozen)') 
        : (lang === 'zh' ? '阶段 2 (解锁骨干精雕训练)' : 'Phase 2 (Backbone unfrozen)');

      addLog(`📈 Epoch ${nextEpoch}/${params.totalEpochs} [${phaseStr}]`);
      addLog(`   ↪ Loss: Train ${stepResult.trainLoss} | Val ${stepResult.valLoss}`);
      addLog(`   ↪ Val Performance: Accuracy ${stepResult.valAcc}% | F1-Macro ${stepResult.valF1}%`);

      if (stepResult.valF1Ema) {
        addLog(`   ↪ EMA State: F1-Macro ${stepResult.valF1Ema}% ⭐ (EMA Active)`);
      }

      if (nextEpoch === 4) {
        addLog('🔓 [unfreeze_backbone] Unfreezing layers. OneCycleLR scheduler starting up...');
      }

      if (nextEpoch % 3 === 0) {
        const nextTrialNum = trialsData.length;
        const isModelComplete = Math.random() > 0.4;
        const randomModel = MODEL_CATALOG[Math.floor(Math.random() * MODEL_CATALOG.length)];
        const simulatedScore = isModelComplete ? parseFloat((70 + Math.random() * 21).toFixed(1)) : parseFloat((25 + Math.random() * 20).toFixed(1));

        const newTrial: OptunaTrial = {
          trialNum: nextTrialNum,
          modelLabel: randomModel.label,
          params: {
            lrHead: (1e-4 + Math.random() * 2e-3).toExponential(1),
            dropout: parseFloat((0.15 + Math.random() * 0.3).toFixed(2)),
            mixup: parseFloat((Math.random() * 0.35).toFixed(2)),
            gamma: parseFloat((0.5 + Math.random() * 2).toFixed(1)),
          },
          score: simulatedScore,
          status: isModelComplete ? 'Complete' : 'Pruned',
        };

        setTrialsData(prev => [newTrial, ...prev]);
        addLog(`🧪 [Optuna HPO] Trial #${nextTrialNum} ended. Score: ${newTrial.score}%. Status: ${newTrial.status}`);
      }

    }, 800);

    return () => clearTimeout(interval);
  }, [isTraining, currentEpoch]);

  const finishTrainingSimulation = () => {
    const bestEpoch = [...epochsData].sort((a, b) => (b.valF1Ema || b.valF1) - (a.valF1Ema || a.valF1))[0];
    const bestScore = bestEpoch ? (bestEpoch.valF1Ema || bestEpoch.valF1) : 0;

    const finalMyTrial: OptunaTrial = {
      trialNum: trialsData.length,
      modelLabel: lang === 'zh' ? `★ 您调配的 ${selectedModel.label}` : `★ Your custom ${selectedModel.label}`,
      params: {
        lrHead: params.lrHead.toExponential(1),
        dropout: params.dropout,
        mixup: params.mixupAlpha,
        gamma: params.focalGamma,
      },
      score: parseFloat(bestScore.toFixed(1)),
      status: 'Complete',
    };
    setTrialsData(prev => [finalMyTrial, ...prev]);

    addLog('✅ HPO simulation study cycle finished!');
    addLog(`💾 Saved weights to "best_${selectedModel.name.split('.')[0]}_trial.pth".`);

    if (bestScore >= 88) {
      setFeedbackMsg({
        type: 'success',
        textZh: `🏆 顶级对齐配置！您达成了 F1-score ${bestScore.toFixed(1)}% 的神级诊断成绩。学习率配比完美，加入 EMA 指数平滑阻击了过拟合，具备顶尖的临床普适度检测！`,
        textEn: `🏆 God-tier configuration! You secured a peak validation F1-score of ${bestScore.toFixed(1)}%. Outstanding learning rates, and EMA smoothing successfully insulated the model output against overfitting.`
      });
    } else if (bestScore >= 78) {
      setFeedbackMsg({
        type: 'warn',
        textZh: `机能表现尚可：F1-score ${bestScore.toFixed(1)}%。Mixup数据混合可能稍微偏高，导致后期稍微有些欠拟合。建议调小 Mixup 或将特征微调学习度稍微调低。`,
        textEn: `Moderate configuration! Validation F1-score of ${bestScore.toFixed(1)}%. Standard Mixup blend factor might be slightly intensive, slowing down peak classification. Try dropping your learning rates or Mixup.`
      });
    } else {
      setFeedbackMsg({
        type: 'error',
        textZh: `诊断率过低警告：得分为 ${bestScore.toFixed(1)}%。超参配比面临梯度倾覆或退火失效风险。过高的特征学习率或者为0的混合因子可能导致过早跑飞，建议点击一键重置，开启真金推荐配比。`,
        textEn: `Advisory Warning: Validation F1-score is stagnant at ${bestScore.toFixed(1)}%. Your coordinates are prone to exploding gradients. Try clicking the "Reset Configuration" button to start over with safe defaults.`
      });
    }
  };

  const resetParams = () => {
    setParams({
      modelName: MODEL_CATALOG[0].name,
      lrHead: 1.5e-3,
      lrBackbone: 4.5e-5,
      dropout: 0.3,
      mixupAlpha: 0.2,
      focalGamma: 1.5,
      labelSmoothing: 0.1,
      weightDecay: 1e-4,
      patience: 5,
      useEma: true,
      totalEpochs: 15,
    });
    setIsTraining(false);
    setCurrentEpoch(0);
    setEpochsData([]);
    setTrialsData([]);
    setConsoleLogs([]);
    setFeedbackMsg(null);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Parameters Panel */}
      <div className="xl:col-span-4 bg-white border border-slate-100 rounded-2xl shadow-sm p-5 space-y-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Sliders className="h-4.5 w-4.5 text-cyan-500" /> {t.paramHeading}
            </h3>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
              {t.configNote}
            </span>
          </div>

          {/* Model selection catalog */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">{t.backboneLabel}</label>
            <select
              disabled={isTraining}
              value={params.modelName}
              onChange={(e) => setParams({ ...params, modelName: e.target.value })}
              className="w-full h-9 rounded-lg border border-slate-200 text-xs px-2.5 bg-white text-slate-700 focus:outline-none focus:border-cyan-500 disabled:opacity-55"
            >
              {MODEL_CATALOG.map((m) => (
                <option key={m.name} value={m.name}>
                  {m.label} ({m.type}, {m.parameters})
                </option>
              ))}
            </select>
            <div className="text-[10.5px] text-slate-400 leading-normal bg-cyan-50/40 p-2.5 border rounded-lg">
              <b>{selectedModel.label}:</b> {lang === 'zh' ? selectedModel.descriptionZh : selectedModel.descriptionEn} <br className="my-1" />
              <span className="font-mono text-[9.5px] text-cyan-600 font-bold block mt-1">
                {lang === 'zh' ? `图像尺寸: ${selectedModel.imgSize}px | 单批 batch: ${selectedModel.batchSize} (不溢显存)` : `Img: ${selectedModel.imgSize}px | Batch size: ${selectedModel.batchSize} (VRAM Safe)`}
              </span>
            </div>
          </div>

          {/* LR Sliders */}
          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>{t.lrHeadLabel}</span>
                <span className="font-mono text-cyan-600 font-bold">{params.lrHead.toExponential(1)}</span>
              </div>
              <input
                disabled={isTraining}
                type="range"
                min="0.0003"
                max="0.003"
                step="0.0001"
                value={params.lrHead}
                onChange={(e) => setParams({ ...params, lrHead: parseFloat(e.target.value) })}
                className="w-full mt-2 accent-cyan-600 cursor-ew-resize disabled:opacity-40"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>{t.lrBackboneLabel}</span>
                <span className="font-mono text-cyan-600 font-bold">{params.lrBackbone.toExponential(1)}</span>
              </div>
              <input
                disabled={isTraining}
                type="range"
                min="0.00001"
                max="0.0001"
                step="0.000005"
                value={params.lrBackbone}
                onChange={(e) => setParams({ ...params, lrBackbone: parseFloat(e.target.value) })}
                className="w-full mt-2 accent-cyan-600 cursor-ew-resize disabled:opacity-40"
              />
            </div>
          </div>

          {/* Parameters and toggle checkboxes */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <h4 className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">
              {lang === 'zh' ? '2. 泛化增强及损失平滑因子' : '2. Normalization & Loss Decays'}
            </h4>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-bold text-slate-600 block">{t.mixupLabel}</span>
                <input
                  disabled={isTraining}
                  type="range"
                  min="0.0"
                  max="0.4"
                  step="0.05"
                  value={params.mixupAlpha}
                  onChange={(e) => setParams({ ...params, mixupAlpha: parseFloat(e.target.value) })}
                  className="w-full mt-1.5 accent-cyan-600 disabled:opacity-45"
                />
                <span className="text-[9px] text-slate-400 font-mono">α={params.mixupAlpha}</span>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-600 block">{t.focalLabel}</span>
                <input
                  disabled={isTraining}
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.25"
                  value={params.focalGamma}
                  onChange={(e) => setParams({ ...params, focalGamma: parseFloat(e.target.value) })}
                  className="w-full mt-1.5 accent-cyan-600 disabled:opacity-45"
                />
                <span className="text-[9px] text-slate-400 font-mono">γ={params.focalGamma}</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 border rounded-lg">
              <span className="text-xs font-bold text-slate-700">{t.emaToggle}</span>
              <input
                disabled={isTraining}
                type="checkbox"
                checked={params.useEma}
                onChange={(e) => setParams({ ...params, useEma: e.target.checked })}
                className="h-4.5 w-4.5 rounded text-cyan-600 focus:ring-cyan-500 border-slate-300 pointer-events-auto disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Action button triggers */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          <button
            id="start-train-btn"
            disabled={isTraining}
            onClick={startTraining}
            className="w-full h-11 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold shadow-sm transition flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isTraining ? (
              <>
                <Zap className="h-4 w-4 animate-spin text-white" />
                <span>{lang === 'zh' ? `正在跑 HPO Epoch ${currentEpoch}/${params.totalEpochs}...` : `Training Epoch ${currentEpoch}/${params.totalEpochs}...`}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current text-white" />
                <span>{t.startTrain}</span>
              </>
            )}
          </button>

          <button
            id="reset-train-btn"
            onClick={resetParams}
            className="w-full h-10 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.resetStudy}</span>
          </button>
        </div>
      </div>

      {/* Real-time Charts & Output Logs Panels */}
      <div className="xl:col-span-8 flex flex-col gap-6">
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 flex flex-col justify-between gap-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-3 gap-2">
            <div className="flex flex-wrap gap-1">
              <button
                id="tab-chart-btn"
                onClick={() => setActiveTab('chart')}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeTab === 'chart' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <LineChart className="h-3.5 w-3.5" />
                <span>{t.learningCurve}</span>
              </button>
              <button
                id="tab-trials-btn"
                onClick={() => setActiveTab('trials')}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeTab === 'trials' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Table className="h-3.5 w-3.5" />
                <span>{t.trialsRank}</span>
              </button>
              <button
                id="tab-logs-btn"
                onClick={() => setActiveTab('logs')}
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  activeTab === 'logs' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>{t.stdoutLogs}</span>
              </button>
            </div>

            {/* Run Indicator bubble */}
            <div className="flex items-center gap-1 text-[11px] font-mono font-bold self-end sm:self-auto">
              {isTraining ? (
                <span className="flex items-center gap-1 text-cyan-600">
                  <span className="h-2 w-2 rounded-full bg-cyan-500 animate-ping"></span>
                  {lang === 'zh' ? '正在加速寻优...' : 'Accelerating study...'}
                </span>
              ) : (
                <span className="text-slate-400">● {lang === 'zh' ? '准备就绪 / GPU 空闲' : 'Idle / GPU Ready'}</span>
              )}
            </div>
          </div>

          {/* Active Tab Panel render */}
          <div className="h-[285px] w-full flex items-center justify-center font-mono text-[11px]">
            {activeTab === 'chart' && (
              epochsData.length === 0 ? (
                <div className="text-center p-8 text-slate-400 flex flex-col items-center justify-center gap-3">
                  <div className="p-4 rounded-full bg-slate-50 border border-dashed border-slate-200">
                    <Activity className="h-8 w-8 text-slate-300" />
                  </div>
                  <p className="font-sans text-xs">
                    {lang === 'zh' 
                      ? '暂无实验曲线。点击左侧按钮，开启您设定的骨腔 AI 强化模拟训练！' 
                      : 'No curve points plotted. Press the primary action button to spark simulated calculations.'}
                  </p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={epochsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0891b2" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#0891b2" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="epoch" label={{ value: 'Epoch', position: 'insideBottom', offset: -5 }} />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend verticalAlign="top" height={36}/>
                    <Area type="monotone" name={lang === 'zh' ? "验证集 F1 (%)" : "Validation F1 (%)"} dataKey="valF1" stroke="#0891b2" strokeWidth={2} fillOpacity={1} fill="url(#colorAcc)" />
                    {params.useEma && <Area type="monotone" name={lang === 'zh' ? "EMA平滑 F1 (%)" : "EMA F1 (%)"} dataKey="valF1Ema" stroke="#10b981" strokeWidth={2} fillOpacity={0} />}
                    <Area type="monotone" name={lang === 'zh' ? "训练损失 (Loss × 25)" : "Train Loss (Loss × 25)"} dataKey="trainLoss" stroke="#ef4444" strokeWidth={1} fillOpacity={1} fill="url(#colorLoss)" transform="scale(25)" />
                  </AreaChart>
                </ResponsiveContainer>
              )
            )}

            {activeTab === 'trials' && (
              <div className="w-full h-full overflow-y-auto">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold">
                      <th className="p-2.5">{lang === 'zh' ? '试验 ID' : 'Trial ID'}</th>
                      <th className="p-2.5">{lang === 'zh' ? '测试选择骨骼' : 'Model Backbone'}</th>
                      <th className="p-2.5">{lang === 'zh' ? '头部 Lr' : 'Head LR'}</th>
                      <th className="p-2.5">Dropout</th>
                      <th className="p-2.5">Mixup α</th>
                      <th className="p-2.5">Focal γ</th>
                      <th className="p-2.5 text-right">{lang === 'zh' ? 'F1值(Macro)' : 'F1 Macro'}</th>
                      <th className="p-2.5 text-center">{lang === 'zh' ? '状态' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trialsData.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-slate-400">
                          {lang === 'zh' 
                            ? '暂无试验记录。Optuna HPO 会在仿真中自动产生多组超参配比竞跑！' 
                            : 'No studies recorded yet. TPE Optimizer generates parallel trials in background.'}
                        </td>
                      </tr>
                    ) : (
                      trialsData.map((t) => (
                        <tr key={t.trialNum} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                          <td className="p-2.5 font-mono text-slate-500">Trial #{t.trialNum}</td>
                          <td className="p-2.5 font-semibold text-slate-800">{t.modelLabel}</td>
                          <td className="p-2.5 font-mono text-slate-500">{t.params.lrHead}</td>
                          <td className="p-2.5 font-mono text-slate-500">{t.params.dropout}</td>
                          <td className="p-2.5 font-mono text-slate-500">{t.params.mixup}</td>
                          <td className="p-2.5 font-mono text-slate-500">{t.params.gamma}</td>
                          <td className="p-2.5 font-mono font-bold text-slate-800 text-right">{t.score}%</td>
                          <td className="p-2.5 text-center">
                            <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              t.status === 'Complete'
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                : 'bg-red-50 text-red-500 border border-red-100'
                            }`}>
                              {t.status === 'Complete' 
                                ? (lang === 'zh' ? '探索完成' : 'Complete') 
                                : (lang === 'zh' ? '中途剪枝' : 'Pruned')}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'logs' && (
              <div className="w-full h-full bg-slate-950 rounded-xl overflow-y-auto p-4 flex flex-col gap-1 text-emerald-400 font-mono text-[10px] leading-relaxed">
                {consoleLogs.length === 0 ? (
                  <p className="text-slate-500 italic font-mono p-4">
                    {lang === 'zh' ? '控制台就绪，等待下发模拟 HPO 寻优参数...' : 'Terminal passive. Boot parameters from controller to stream outputs ...'}
                  </p>
                ) : (
                  consoleLogs.map((log, idx) => (
                    <div key={idx} className="font-mono">{log}</div>
                  ))
                )}
                <div ref={logsEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Dynamic educational coach tips report */}
        {feedbackMsg && (
          <div className={`p-5 rounded-2xl border flex gap-3.5 animate-fadeIn ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : feedbackMsg.type === 'warn'
              ? 'bg-amber-50 border-amber-200 text-amber-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <Info className={`h-6 w-6 shrink-0 ${
              feedbackMsg.type === 'success' ? 'text-emerald-500' : feedbackMsg.type === 'warn' ? 'text-amber-500' : 'text-red-500'
            }`} />
            <div>
              <p className="text-xs font-black uppercase tracking-wider">
                👩‍⚕️ {lang === 'zh' ? 'AI 骨科学堂诊断报告 / HPO Feedback:' : 'AI HPO Tuning Advisor Advisory Feedback:'}
              </p>
              <p className="text-xs mt-1.5 font-medium leading-relaxed select-text">
                {lang === 'zh' ? feedbackMsg.textZh : feedbackMsg.textEn}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
