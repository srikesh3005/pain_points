import type { VercelRequest, VercelResponse } from '@vercel/node';
import admin from 'firebase-admin';

type Severity = 'low' | 'medium' | 'high';
type Frequency = 'low' | 'medium' | 'high';

type AnalysisRequest = {
  subreddits: string[];
  keywords: string[];
  timeRange: '7d' | '30d';
};

type AnalysisResult = {
  summary: string;
  painPoints: Array<{
    pain: string;
    audience: string;
    severity: Severity;
    frequency: Frequency;
  }>;
  clusters: Array<{
    clusterName: string;
    relatedPainPoints: string[];
  }>;
  ideas: Array<{
    ideaTitle: string;
    problemItSolves: string;
    targetUser: string;
    mvpScope: string[];
    whyExistingToolsFail: string;
  }>;
};

const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';

function setCors(res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function initFirebaseAdmin() {
  if (admin.apps.length > 0) return admin.app();

  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  const projectId = process.env.FIREBASE_PROJECT_ID;

  if (!serviceAccount || !projectId) {
    throw new Error('Missing Firebase admin environment variables');
  }

  const credentials = JSON.parse(serviceAccount);

  return admin.initializeApp({
    credential: admin.credential.cert(credentials),
    projectId,
  });
}

function validateRequest(body: AnalysisRequest) {
  if (!body || !Array.isArray(body.subreddits) || body.subreddits.length === 0) {
    return 'At least one subreddit is required.';
  }
  if (!Array.isArray(body.keywords)) {
    return 'Keywords must be an array.';
  }
  if (body.subreddits.length > 10 || body.keywords.length > 20) {
    return 'Too many subreddits or keywords.';
  }
  if (body.timeRange !== '7d' && body.timeRange !== '30d') {
    return 'Invalid time range.';
  }
  return null;
}

async function callOpenRouter(request: AnalysisRequest): Promise<AnalysisResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || 'meta-llama/llama-2-7b-chat';

  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const prompt = `You are an analyst. Given these subreddits: ${request.subreddits.join(
    ', '
  )}. Keywords: ${request.keywords.join(', ') || 'none'}. Time range: ${
    request.timeRange
  }. Return ONLY valid JSON (no markdown, no extra text) with keys: summary (string), painPoints (array of {pain,audience,severity,frequency}), clusters (array of {clusterName,relatedPainPoints}), ideas (array of {ideaTitle,problemItSolves,targetUser,mvpScope,whyExistingToolsFail}). Severity and frequency must be low|medium|high.`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'HTTP-Referer': process.env.ALLOWED_ORIGIN || 'http://localhost',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: 'Return only valid JSON without markdown formatting.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter error: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as {
    choices: Array<{ message: { content: string } }>;
  };

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('OpenRouter returned empty response');
  }

  try {
    // Remove markdown code blocks if present
    const cleaned = content
      .replace(/^```(?:json)?\s*/gm, '')
      .replace(/```\s*$/gm, '')
      .trim();
    return JSON.parse(cleaned) as AnalysisResult;
  } catch {
    throw new Error(`Failed to parse response as JSON: ${content.substring(0, 200)}`);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    initFirebaseAdmin();
    const decoded = await admin.auth().verifyIdToken(token);

    const body = req.body as AnalysisRequest;
    const validationError = validateRequest(body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const result = await callOpenRouter(body);

    await admin.firestore().collection('analyses').add({
      userId: decoded.uid,
      request: body,
      result,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error';
    return res.status(500).json({ error: message });
  }
}
