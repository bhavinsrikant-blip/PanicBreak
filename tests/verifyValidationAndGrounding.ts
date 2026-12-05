import assert from 'node:assert/strict';
import {
  analyzeConversation,
  checkRateLimit,
  groundEvidenceInTranscript,
  MAX_TRANSCRIPT_LENGTH,
  validateAnalysisResult,
} from '../server/analyzeHandler.ts';

async function runDeterministicChecks() {
  // 1. Verbatim evidence grounding checks
  const sample =
    'Caller: Stay on video call, do not tell your family, and transfer ₹50,000 via UPI immediately.';

  assert.equal(
    groundEvidenceInTranscript('do not tell your family', sample),
    'do not tell your family'
  );
  assert.equal(
    groundEvidenceInTranscript('"TRANSFER ₹50,000 VIA UPI IMMEDIATELY"', sample),
    'transfer ₹50,000 via UPI immediately'
  );
  assert.equal(
    groundEvidenceInTranscript('Install AnyDesk right now', sample),
    null,
    'Hallucinated evidence not in transcript must be rejected'
  );

  // 2. Structured result validation & anti-hallucination filtering
  const validated = validateAnalysisResult(
    {
      riskLevel: 'CRITICAL',
      scamCategory: 'Digital Arrest Scam',
      summary: 'A caller is coercing a money transfer under secrecy.',
      redFlags: [
        {
          signal: 'Secrecy demand',
          evidence: 'do not tell your family',
          explanation: 'Legitimate agencies do not forbid talking to family.',
        },
        {
          signal: 'Hallucinated flag',
          evidence: 'Send Bitcoin to wallet XYZ',
          explanation: 'Should be filtered out because quote does not exist.',
        },
      ],
      manipulationTactics: [
        {
          tactic: 'Financial coercion',
          evidence: 'transfer ₹50,000 via UPI immediately',
          explanation: 'Pressuring for an urgent transfer before verification.',
          riskLevel: 'CRITICAL',
          recommendedAction: 'Hang up and do not transfer any money.',
        },
        {
          tactic: 'Fake remote access',
          evidence: 'Download TeamViewer now',
          explanation: 'Should be filtered out because quote does not exist.',
          riskLevel: 'HIGH',
          recommendedAction: 'Do not install anything.',
        },
      ],
      immediateActions: ['Hang up immediately.'],
      verificationSteps: ['Visit your local police station in person.'],
      confidence: 'HIGH',
      limitations: [],
    },
    sample
  );

  assert.ok(validated);
  assert.equal(validated.redFlags.length, 1);
  assert.equal(validated.manipulationTactics.length, 1);
  assert.equal(validated.manipulationTactics[0].tactic, 'Financial coercion');
  assert.ok(
    validated.limitations.some((l) => l.toLowerCase().includes('identity')),
    'Must enforce identity limitation'
  );
  assert.ok(
    validated.limitations.some((l) => l.toLowerCase().includes('guarantee')),
    'Must enforce no-guarantee limitation'
  );

  // 3. LOW risk never retains spurious redFlags/tactics
  const lowValidated = validateAnalysisResult(
    {
      riskLevel: 'LOW',
      scamCategory: 'Legitimate Routine Communication',
      summary: 'Routine clinic appointment reminder.',
      redFlags: [
        {
          signal: 'Spurious',
          evidence: 'appointment',
          explanation: 'Should be cleared on LOW risk.',
        },
      ],
      manipulationTactics: [],
      immediateActions: ['Confirm using your clinic card number.'],
      verificationSteps: ['Call clinic reception directly.'],
      confidence: 'HIGH',
      limitations: [],
    },
    'Routine dental appointment tomorrow at 10 AM.'
  );
  assert.ok(lowValidated);
  assert.equal(lowValidated.redFlags.length, 0);
  assert.equal(lowValidated.manipulationTactics.length, 0);

  // 4. Input validation checks
  const emptyRes = await analyzeConversation({transcript: '   '}, '127.0.0.99');
  assert.equal(emptyRes.status, 400);
  assert.equal((emptyRes.body as {code: string}).code, 'EMPTY_INPUT');

  const longRes = await analyzeConversation(
    {transcript: 'a'.repeat(MAX_TRANSCRIPT_LENGTH + 1)},
    '127.0.0.98'
  );
  assert.equal(longRes.status, 400);
  assert.equal((longRes.body as {code: string}).code, 'INPUT_TOO_LONG');

  // 5. Rate limiter check (30 requests allowed, 31st blocked)
  const testIp = '192.0.2.77';
  for (let i = 0; i < 30; i++) {
    assert.equal(checkRateLimit(testIp), true);
  }
  assert.equal(checkRateLimit(testIp), false);

  console.log('ALL DETERMINISTIC VALIDATION, GROUNDING, AND RATE-LIMIT CHECKS PASSED');
}

runDeterministicChecks().catch((err) => {
  console.error(err);
  process.exit(1);
});
