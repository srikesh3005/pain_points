export type Severity = 'low' | 'medium' | 'high';
export type Frequency = 'low' | 'medium' | 'high';
export type TimeRange = '7d' | '30d';

export interface PainPoint {
  pain: string;
  audience: string;
  severity: Severity;
  frequency: Frequency;
}

export interface PainCluster {
  clusterName: string;
  relatedPainPoints: string[];
}

export interface ProductIdea {
  ideaTitle: string;
  problemItSolves: string;
  targetUser: string;
  mvpScope: string[];
  whyExistingToolsFail: string;
}

export interface AnalysisResult {
  summary: string;
  painPoints: PainPoint[];
  clusters: PainCluster[];
  ideas: ProductIdea[];
}

export interface AnalysisRequest {
  subreddits: string[];
  keywords: string[];
  timeRange: TimeRange;
}
