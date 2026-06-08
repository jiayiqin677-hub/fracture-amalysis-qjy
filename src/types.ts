export interface FractureClass {
  id: string;
  nameEn: string;
  nameZh: string;
  descriptionZh: string;
  descriptionEn: string;
  clinicalSignificanceZh: string;
  clinicalSignificanceEn: string;
  difficultyToDetect: 'Easy' | 'Medium' | 'Hard';
  commonSitesZh: string;
  commonSitesEn: string;
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
}

export interface ModelCandidate {
  name: string;
  label: string;
  imgSize: number;
  batchSize: number;
  type: 'CNN' | 'Transformer' | 'Hybrid';
  parameters: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface SimulationParams {
  modelName: string;
  lrHead: number;
  lrBackbone: number;
  dropout: number;
  mixupAlpha: number;
  focalGamma: number;
  labelSmoothing: number;
  weightDecay: number;
  patience: number;
  useEma: boolean;
  totalEpochs: number;
}

export interface SimulatedEpoch {
  epoch: number;
  phase: number;
  trainLoss: number;
  valLoss: number;
  valAcc: number;
  valF1: number;
  valF1Ema?: number;
  isBest?: boolean;
}

export interface OptunaTrial {
  trialNum: number;
  modelLabel: string;
  params: {
    lrHead: string;
    dropout: number;
    mixup: number;
    gamma: number;
  };
  score: number;
  status: 'Complete' | 'Pruned' | 'Running';
}

export interface CodeBlock {
  title: string;
  category: string;
  zhTitle: string;
  descriptionZh: string;
  descriptionEn: string;
  code: string;
  whatsGoingOnZh: string[];
  whatsGoingOnEn: string[];
}
