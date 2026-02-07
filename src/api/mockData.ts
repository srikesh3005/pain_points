import { AnalysisRequest, AnalysisResult } from '../types';

export function buildMockAnalysisResult(request: AnalysisRequest): AnalysisResult {
  const scope = request.subreddits.length > 0 ? `r/${request.subreddits.join(', r/')}` : 'selected subreddits';
  const keywordText = request.keywords.length > 0 ? ` Keywords: ${request.keywords.join(', ')}.` : '';

  return {
    summary:
      `Mock analysis for ${scope} over ${request.timeRange}.${keywordText} This is sample data to help you wire up the UI while the backend is in progress.`,
    painPoints: [
      {
        pain: 'Users struggle to keep track of feature requests across multiple channels.',
        audience: 'Indie SaaS founders',
        severity: 'high',
        frequency: 'high',
      },
      {
        pain: 'Customer support tickets are duplicated and lack clear prioritization.',
        audience: 'Support teams at small startups',
        severity: 'medium',
        frequency: 'high',
      },
      {
        pain: 'Feedback is scattered and not tied to revenue impact.',
        audience: 'Product managers',
        severity: 'medium',
        frequency: 'medium',
      },
    ],
    clusters: [
      {
        clusterName: 'Feedback Consolidation',
        relatedPainPoints: [
          'Duplicate feedback across channels',
          'No single source of truth for requests',
          'Hard to see trends over time',
        ],
      },
      {
        clusterName: 'Prioritization Clarity',
        relatedPainPoints: [
          'Requests lack business impact scoring',
          'Difficult to align stakeholders',
          'No clear roadmap justification',
        ],
      },
    ],
    ideas: [
      {
        ideaTitle: 'Unified Feedback Inbox',
        problemItSolves: 'Aggregates user feedback from multiple sources into one workspace.',
        targetUser: 'Product leads at early-stage SaaS teams',
        mvpScope: [
          'Connect Reddit, Intercom, and Zendesk',
          'Auto-deduplicate similar feedback',
          'Simple tagging and triage workflow',
        ],
        whyExistingToolsFail:
          'Most tools focus on support tickets but not community discussions, leaving insights fragmented.',
      },
      {
        ideaTitle: 'Pain-to-Roadmap Scoring',
        problemItSolves: 'Scores pain points by frequency and severity to guide roadmap decisions.',
        targetUser: 'Founders and PMs who need lightweight prioritization',
        mvpScope: [
          'Frequency and severity scoring',
          'Exportable prioritization report',
          'Weekly digest email',
        ],
        whyExistingToolsFail:
          'Existing roadmapping tools require heavy setup and miss raw community context.',
      },
    ],
  };
}
