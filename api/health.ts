import type {IncomingMessage, ServerResponse} from 'http';
import {isApiConfigured} from '../server/analyzeHandler.ts';

interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default function handler(_req: IncomingMessage, res: VercelRes) {
  res.status(200).json({
    ok: true,
    configured: isApiConfigured(),
  });
}
