import React, { useState } from 'react';
import { CODE_SNIPPETS, i18n } from '../data/fractureData';
import { CodeBlock } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Eye, Check, ChevronDown, Award, Lightbulb, Play, Layers } from 'lucide-react';

interface CodeDissectorProps {
  lang: 'zh' | 'en';
}

export default function CodeDissector({ lang }: CodeDissectorProps) {
  const t = i18n[lang];
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0);
  const snippet = CODE_SNIPPETS[activeSnippetIdx];

  // Interactivity for Loss Widget: Tweak validation of Focal Loss
  const [focalGamma, setFocalGamma] = useState(1.5);
  const [sampleProb, setSampleProb] = useState(0.3);

  // Interactivity for Mixup Widget: Blend factor
  const [mixupLambda, setMixupLambda] = useState(0.4);

  // Generate curves for Focal Loss visualization
  const getFocalLossCurve = () => {
    const data = [];
    const ceLabel = lang === 'zh' ? '普通交叉熵 (CE)' : 'Standard CE';
    const focalLabel = lang === 'zh' ? '骨折聚焦损失 (Focal)' : 'Focal Loss';

    for (let p_val = 0.05; p_val <= 0.95; p_val += 0.05) {
      // Regular CE: -log(pt)
      const ce = -Math.log(p_val);
      // Focal Loss: -(1-pt)^gamma * log(pt)
      const focal = -Math.pow(1 - p_val, focalGamma) * Math.log(p_val);
      data.push({
        p: p_val.toFixed(2),
        [ceLabel]: parseFloat(ce.toFixed(2)),
        [focalLabel]: parseFloat(focal.toFixed(2)),
      });
    }
    return data;
  };

  const getFocalValue = () => {
    const ce = -Math.log(sampleProb);
    const focal = -Math.pow(1 - sampleProb, focalGamma) * Math.log(sampleProb);
    return {
      ce: ce.toFixed(3),
      focal: focal.toFixed(3),
      multiplier: (focal / ce * 100).toFixed(1)
    };
  };

  const ceLabel = lang === 'zh' ? '普通交叉熵 (CE)' : 'Standard CE';
  const focalLabel = lang === 'zh' ? '骨折聚焦损失 (Focal)' : 'Focal Loss';

  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800">{t.codeHeading}</h3>
        <p className="text-xs text-slate-500 mt-1">
          {t.codeDesc}
        </p>

        {/* Snippet Tabs */}
        <div className="flex flex-wrap gap-2 mt-4 border-b border-slate-100 pb-3">
          {CODE_SNIPPETS.map((item, idx) => (
            <button
              id={`code-snippet-tab-${idx}`}
              key={item.title}
              onClick={() => setActiveSnippetIdx(idx)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeSnippetIdx === idx
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Code block and bullets */}
        <div className="lg:col-span-7 bg-slate-900 text-slate-100 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
          <div className="p-4 bg-slate-800 border-b border-slate-700/80 flex items-center justify-between select-none">
            <span className="text-xs font-mono text-cyan-400 font-semibold">
              {lang === 'zh' ? snippet.zhTitle : `${activeSnippetIdx + 1}. PyTorch ${snippet.title} Implement`}
            </span>
            <span className="text-[10px] font-mono uppercase bg-slate-700/50 text-slate-300 px-2 py-0.5 rounded">
              {snippet.category}
            </span>
          </div>

          <div className="p-5 font-mono text-xs overflow-x-auto leading-relaxed max-h-[460px] bg-slate-950">
            <p className="text-[11px] text-slate-400 mb-3 font-sans leading-relaxed">
              {lang === 'zh' ? snippet.descriptionZh : snippet.descriptionEn}
            </p>
            <pre className="text-emerald-400/90 font-mono">
              <code>{snippet.code}</code>
            </pre>
          </div>

          {/* Under-code bullets */}
          <div className="p-5 bg-slate-900 border-t border-slate-800/80">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2.5 flex items-center gap-1 select-none">
              <Eye className="h-3.5 w-3.5 text-cyan-400" /> {t.mechanics}:
            </h4>
            <ul className="space-y-2">
              {(lang === 'zh' ? snippet.whatsGoingOnZh : snippet.whatsGoingOnEn).map((bullet, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] text-cyan-400 font-bold font-mono">
                    {i + 1}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Interactive Sandbox Widgets */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Snip 0: Focal Loss curve widget */}
          {activeSnippetIdx === 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="border-b pb-2">
                <h4 className="text-sm font-bold text-slate-800">{t.focalToy}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">{t.focalToyDesc}</p>
              </div>

              {/* Adjust parameter sliders */}
              <div className="space-y-3.5 bg-slate-50 p-4 rounded-xl">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{t.gammaFactor}</span>
                    <span className="text-cyan-600 font-mono font-bold">γ={focalGamma}</span>
                  </div>
                  <input
                    id="slider-gamma"
                    type="range"
                    min="0"
                    max="5"
                    step="0.5"
                    value={focalGamma}
                    onChange={(e) => setFocalGamma(parseFloat(e.target.value))}
                    className="w-full mt-2 accent-cyan-600 cursor-ew-resize"
                  />
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                    {t.gammaNote}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{t.probFactor}</span>
                    <span className="text-purple-600 font-mono font-bold">p={(sampleProb * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    id="slider-prob"
                    type="range"
                    min="0.05"
                    max="0.95"
                    step="0.05"
                    value={sampleProb}
                    onChange={(e) => setSampleProb(parseFloat(e.target.value))}
                    className="w-full mt-2 accent-purple-600 cursor-ew-resize"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    {sampleProb <= 0.3 ? t.probHard : t.probEasy}
                  </p>
                </div>
              </div>

              {/* Comparison Box */}
              <div className="grid grid-cols-2 gap-2 text-center bg-cyan-50/50 border border-cyan-100 p-3 rounded-xl select-none">
                <div>
                  <p className="text-[9.5px] text-slate-500 font-bold uppercase">{t.focalValText}</p>
                  <p className="text-base font-black text-slate-800 mt-0.5 font-mono">{getFocalValue().ce}</p>
                </div>
                <div>
                  <p className="text-[9.5px] text-slate-500 font-bold uppercase">{t.focalEmaValText}</p>
                  <p className="text-base font-black text-cyan-600 mt-0.5 font-mono">{getFocalValue().focal}</p>
                  <p className="text-[9px] text-cyan-700 font-sans mt-0.5">
                    {lang === 'zh' 
                      ? `保留了 CrossEntropy 的 ${getFocalValue().multiplier}% 强度` 
                      : `Keeps ${getFocalValue().multiplier}% load`}
                  </p>
                </div>
              </div>

              {/* Recharts Curve lines */}
              <div className="h-[180px] w-full font-mono text-[9px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getFocalLossCurve()} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="p" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey={ceLabel} stroke="#94a3b8" strokeWidth={1.5} dot={false} />
                    <Line type="monotone" dataKey={focalLabel} stroke="#0891b2" strokeWidth={2.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Snip 1: Mixup blend widget */}
          {activeSnippetIdx === 1 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="border-b pb-2">
                <h4 className="text-sm font-bold text-slate-800">{t.mixupToy}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">{t.mixupToyDesc}</p>
              </div>

              {/* Slider for Lambda */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{t.mixupLam}</span>
                  <span className="text-cyan-600 font-mono font-bold">λ={(mixupLambda * 100).toFixed(0)}%</span>
                </div>
                <input
                  id="slider-lambda"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={mixupLambda}
                  onChange={(e) => setMixupLambda(parseFloat(e.target.value))}
                  className="w-full mt-2 accent-cyan-600 cursor-ew-resize"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                  <span>B (0.0)</span>
                  <span>A & B (0.5)</span>
                  <span>A (1.0)</span>
                </div>
              </div>

              {/* Mixup visuals render */}
              <div className="border border-dashed border-slate-200 p-4 rounded-xl space-y-3 bg-slate-50/50">
                <p className="text-xs font-bold text-slate-600">{lang === 'zh' ? '混合图像及标签生成：' : 'Interpolated Output Pair:'}</p>

                <div className="grid grid-cols-7 items-center justify-center gap-1.5 text-center">
                  <div className="col-span-2 border rounded-lg p-2 bg-white text-xs">
                    <p className="font-bold text-slate-700">Image A</p>
                    <p className="text-[10px] text-cyan-600 font-bold mt-1">{lang === 'zh' ? '横行骨折' : 'Transverse'}</p>
                    <div className="mt-1.5 h-6 bg-cyan-100/50 rounded flex items-center justify-center gap-0.5">
                      <span className="h-0.5 w-4 bg-cyan-500 rounded"></span>
                    </div>
                  </div>

                  <span className="text-lg font-bold text-slate-400">+</span>

                  <div className="col-span-2 border rounded-lg p-2 bg-white text-xs">
                    <p className="font-bold text-slate-700">Image B</p>
                    <p className="text-[10px] text-purple-600 font-bold mt-1">{lang === 'zh' ? '螺旋骨折' : 'Spiral'}</p>
                    <div className="mt-1.5 h-6 bg-purple-100/50 rounded flex items-center justify-center gap-0.5">
                      <span className="h-4 w-4 border-2 border-purple-500/80 rounded-full border-t-0 border-r-0"></span>
                    </div>
                  </div>

                  <span className="text-lg font-bold text-slate-400">=</span>

                  <div className="col-span-2 border-2 border-cyan-400/50 rounded-lg p-2 bg-gradient-to-tr from-cyan-50 to-purple-50 text-xs">
                    <p className="font-bold text-slate-800">Mixed</p>
                    <p className="text-[9px] text-slate-500 font-mono mt-1">
                      A: {(mixupLambda * 100).toFixed(0)}%<br />B: {((1 - mixupLambda) * 100).toFixed(0)}%
                    </p>
                    <div className="mt-1 h-6 rounded flex items-center justify-center relative bg-slate-200/50 overflow-hidden">
                      <span
                        style={{ opacity: mixupLambda }}
                        className="absolute h-0.5 w-4 bg-cyan-500 rounded"
                      ></span>
                      <span
                        style={{ opacity: 1 - mixupLambda }}
                        className="absolute h-4 w-4 border-2 border-purple-500/80 rounded-full border-t-0 border-r-0"
                      ></span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white border rounded-xl text-[11px] text-slate-500 font-mono">
                  <p className="text-slate-800 font-bold mb-1">{lang === 'zh' ? '🏷️ 训练损失计算 (mixup_loss):' : '🏷️ Custom Loss Weighted Combination:'}</p>
                  <span>
                    Loss = <b className="text-cyan-600">{mixupLambda.toFixed(2)}</b> × Loss(Pred, A) +{' '}
                    <b className="text-purple-600">{(1 - mixupLambda).toFixed(2)}</b> × Loss(Pred, B)
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Snip 2: Model EMA explainer */}
          {activeSnippetIdx === 2 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="border-b pb-2">
                <h4 className="text-sm font-bold text-slate-800">
                  {lang === 'zh' ? '🎛️ EMA 指数物理平滑抗噪仪' : '🎛️ ModelEMA Stochastic Decayer'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {lang === 'zh' ? '如何除去训练迭代中的非实质性大幅震荡' : 'Eliminate high-frequency variance across training epochs'}
                </p>
              </div>

              {/* Graphical illustration */}
              <div className="space-y-3.5">
                <div className="relative h-20 bg-slate-900 rounded-xl overflow-hidden p-3 font-mono text-[10px] text-slate-300">
                  <div className="absolute top-2 left-3 text-red-400 uppercase tracking-wide">
                    {lang === 'zh' ? '原始单批次权重 (Raw weights)' : 'Raw stochastic weights'}
                  </div>
                  <div className="absolute bottom-2 left-3 text-emerald-400 uppercase tracking-wide">
                    {lang === 'zh' ? 'EMA 平滑后权重 (EMA Shadow)' : 'ModelEMA Moving Shadow'}
                  </div>

                  {/* Sinuous SVG mock line */}
                  <svg className="absolute inset-0 h-full w-full opacity-40">
                    <path
                      d="M 10 50 Q 40 10 80 60 T 150 20 T 220 50 T 290 10"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                    />
                    <path
                      d="M 10 50 Q 40 40 80 45 T 150 35 T 220 40 T 290 35"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3.5"
                    />
                  </svg>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2 text-xs">
                  <p className="font-bold text-slate-700 flex items-center gap-1">
                    <Awards /> {lang === 'zh' ? '平滑降噪的艺术：' : 'The Value of Parameter Shadows:'}
                  </p>
                  <p className="text-slate-500 leading-relaxed text-[11px]">
                    {lang === 'zh' 
                      ? '普通的梯度迭代面临严重的随机批次抖动干扰。EMA 通过以 99.9% 历史记忆与 0.1% 当前改变的渐进配比获得一个极为沉稳的“灵魂分身”。' 
                      : 'Raw checkpoints suffer from extreme high-frequency variations under mini-batch fluctuations. EMA uses high momentum coefficients (0.999) to build a smooth, reliable moving shadow.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Snip 3: TTA transform picker */}
          {activeSnippetIdx === 3 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="border-b pb-2">
                <h4 className="text-sm font-bold text-slate-800">
                  {lang === 'zh' ? '🎛️ TTA 测试时多重增强流程' : '🎛️ TTA Inference Augmentation Pip'}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {lang === 'zh' ? '为什么在推断时旋转照片结果反而更稳健' : 'Why rotating and warping X-rays at test-time boosts F1 metrics'}
                </p>
              </div>

              <div className="relative border p-4 rounded-xl bg-slate-50 flex flex-col items-center justify-center gap-4">
                <div className="flex justify-between items-center w-full pb-2 border-b">
                  <span className="text-xs font-bold text-slate-600">{lang === 'zh' ? '多角度采样流程：' : 'Affine Multi-view Cycle:'}</span>
                  <span className="text-[10px] bg-cyan-100 text-cyan-800 px-2 rounded-full font-bold">
                    {lang === 'zh' ? '5次旋转合并' : '5x Ensemble'}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-2 w-full text-center text-[10px] font-mono">
                  <div className="p-1 border bg-white rounded">
                    <span className="text-xs font-bold font-mono">Raw</span>
                    <p className="text-[8px] text-slate-400 mt-0.5 font-mono">224px</p>
                  </div>
                  <div className="p-1 border bg-white rounded scale-x-[-1]">
                    <span className="text-xs font-bold font-mono">Flip</span>
                    <p className="text-[8px] text-slate-400 mt-0.5 scale-x-[-1] font-mono">Horizontal</p>
                  </div>
                  <div className="p-1 border bg-white rounded scale-110">
                    <span className="text-xs font-bold font-mono">Crop</span>
                    <p className="text-[8px] text-slate-400 mt-1 font-mono">1.1x Zoom</p>
                  </div>
                  <div className="p-1 border bg-white rounded rotate-12">
                    <span className="text-xs font-bold font-mono">Rot</span>
                    <p className="text-[8px] text-slate-400 mt-0.5 font-mono">+10°</p>
                  </div>
                  <div className="p-1 border bg-white rounded -rotate-12">
                    <span className="text-xs font-bold font-mono">Rot</span>
                    <p className="text-[8px] text-slate-400 mt-0.5 font-mono">-10°</p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                  {lang === 'zh' 
                    ? '通过在推断时自适应地算术平均 5 组仿射增强，能够抵消胶片翻拍反光、患者摆位不正导致的判定偏差。' 
                    : 'Averages probabilities across 5 affine projections, preventing diagnostic blindspots from light reflections.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Awards() {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
      <Award className="h-3 w-3" />
    </span>
  );
}
