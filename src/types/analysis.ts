export const INTERACTION_TYPES = [
  'Phone call transcript',
  'WhatsApp message',
  'SMS',
  'Video call conversation',
  'Email',
  'Other',
] as const;

export const CLAIMED_IDENTITIES = [
  'Police / CBI',
  'Bank',
  'Family member',
  'Courier company',
  'Employer / recruiter',
  'Government official',
  'Unknown',
] as const;

export const MAX_TRANSCRIPT_LENGTH = 12000;

export type RiskLevel =
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH'
  | 'CRITICAL'
  | 'INCONCLUSIVE';

export type TacticRiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ConfidenceLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export type InteractionType = (typeof INTERACTION_TYPES)[number];

export type ClaimedIdentity = (typeof CLAIMED_IDENTITIES)[number];

export interface RedFlagItem {
  signal: string;
  evidence: string;
  explanation: string;
}

export interface DetectedTacticItem {
  tactic: string;
  evidence: string;
  explanation: string;
  riskLevel: TacticRiskLevel;
  recommendedAction: string;
}

export interface ScamAnalysisResult {
  riskLevel: RiskLevel;
  scamCategory: string;
  summary: string;
  extractedText?: string;
  redFlags: RedFlagItem[];
  manipulationTactics: DetectedTacticItem[];
  immediateActions: string[];
  verificationSteps: string[];
  confidence: ConfidenceLevel;
  limitations: string[];
  isSampleDemo?: boolean;
  sampleScenarioTitle?: string;
}

export interface AnalyzeRequestPayload {
  transcript: string;
  interactionType: InteractionType;
  claimedIdentity: ClaimedIdentity;
  imageBase64?: string;
  imageMimeType?: 'image/png' | 'image/jpeg' | 'image/webp';
}

export interface AnalyzeErrorResponse {
  error: string;
  code:
    | 'EMPTY_INPUT'
    | 'INPUT_TOO_LONG'
    | 'INVALID_INPUT'
    | 'INVALID_IMAGE'
    | 'IMAGE_TOO_LARGE'
    | 'RATE_LIMITED'
    | 'API_NOT_CONFIGURED'
    | 'UPSTREAM_ERROR'
    | 'TIMEOUT'
    | 'MALFORMED_AI_RESPONSE';
}
