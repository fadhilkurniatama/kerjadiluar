import { PipelineStep } from '../../types/pipeline';
import { Country } from '../../types/common';

export type TStatCard = {
  id: string;
  label: string;
  value: number;
  change: number;
  icon: string;
};

export type TPipelineStage = {
  step: PipelineStep;
  label: string;
  count: number;
  color: string;
};

export type TRecentParticipant = {
  id: string;
  name: string;
  email: string;
  stage: PipelineStep;
  stageLabel: string;
  country: Country;
  registeredAt: string;
  paket: string;
};

export type TAlert = {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
};

export type TDashboardData = {
  stats: TStatCard[];
  pipeline: TPipelineStage[];
  recentParticipants: TRecentParticipant[];
  alerts: TAlert[];
};
