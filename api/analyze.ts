import type {IncomingMessage, ServerResponse} from 'http';
import {analyzeConversation} from '../server/analyzeHandler.ts';

interface VercelReq extends IncomingMessage {
  body?: unknown;
}

interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({error: 'Method not allowed', code: 'INVALID_INPUT'});
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  const result = await analyzeConversation(req.body, clientIp);
  res.status(result.status).json(result.body);
}
