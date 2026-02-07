import { AnalysisRequest, AnalysisResult } from '../types';
import { auth } from '../lib/firebase';

const apiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export async function analyzePainPoints(request: AnalysisRequest): Promise<AnalysisResult> {
  const token = auth.currentUser ? await auth.currentUser.getIdToken() : null;

  const response = await fetch(`${apiBase}/api/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error('Analysis failed');
  }

  return (await response.json()) as AnalysisResult;
}
