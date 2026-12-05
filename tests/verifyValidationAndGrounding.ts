import assert from 'node:assert/strict';
import {
  analyzeConversation,
  checkRateLimit,
  clearServerAnalysisCacheForTests,
  getSelectedModel,
  groundEvidenceInTranscript,
  MAX_TRANSCRIPT_LENGTH,
  validateAnalysisResult,
} from '../server/analyzeHandler.ts';
import {getSampleDemoResult, SAMPLE_SCENARIOS} from '../src/data/scamData.ts';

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

  // 4. Screenshot extractedText grounding (when transcript is empty)
  const screenshotValidated = validateAnalysisResult(
    {
      riskLevel: 'HIGH',
      scamCategory: 'JobShield · Advance-Fee Internship Fraud',
      summary:
        'An internship offer screenshot demands an upfront registration fee without a real interview.',
      extractedText:
        'Congratulations! Selected for Remote Internship. Pay ₹1,499 registration & certificate fee via UPI before 6 PM.',
      redFlags: [
        {
          signal: 'Upfront registration fee demand',
          evidence: 'Pay ₹1,499 registration & certificate fee via UPI',
          explanation: 'Legitimate internships never require payment to join.',
        },
        {
          signal: 'Hallucinated claim',
          evidence: 'Send your passport copy now',
          explanation: 'Not in screenshot text; must be filtered out.',
        },
      ],
      manipulationTactics: [
        {
          tactic: 'Requests for upfront payments',
          evidence: 'Pay ₹1,499 registration & certificate fee via UPI',
          explanation: 'Charging a fee for an internship certificate is a scam signal.',
          riskLevel: 'HIGH',
          recommendedAction: 'Do not pay and verify via official company careers page.',
        },
      ],
      immediateActions: ['Do not transfer ₹1,499 or reply with personal documents.'],
      verificationSteps: ['Verify on the company official website careers portal.'],
      confidence: 'HIGH',
      limitations: [],
    },
    ''
  );
  assert.ok(screenshotValidated);
  assert.ok(screenshotValidated.extractedText?.includes('₹1,499'));
  assert.equal(screenshotValidated.redFlags.length, 1);
  assert.equal(screenshotValidated.manipulationTactics.length, 1);

  // 5. Input & screenshot validation checks
  const emptyRes = await analyzeConversation({transcript: '   '}, '127.0.0.99');
  assert.equal(emptyRes.status, 400);
  assert.equal((emptyRes.body as {code: string}).code, 'EMPTY_INPUT');

  const longRes = await analyzeConversation(
    {transcript: 'a'.repeat(MAX_TRANSCRIPT_LENGTH + 1)},
    '127.0.0.98'
  );
  assert.equal(longRes.status, 400);
  assert.equal((longRes.body as {code: string}).code, 'INPUT_TOO_LONG');

  const badMimeRes = await analyzeConversation(
    {
      transcript: '',
      imageBase64: 'AAAA',
      imageMimeType: 'image/gif',
    },
    '127.0.0.97'
  );
  assert.equal(badMimeRes.status, 400);
  assert.equal((badMimeRes.body as {code: string}).code, 'INVALID_IMAGE');

  const oversizedImgRes = await analyzeConversation(
    {
      transcript: '',
      imageBase64: 'A'.repeat(3_600_005),
      imageMimeType: 'image/png',
    },
    '127.0.0.96'
  );
  assert.equal(oversizedImgRes.status, 400);
  assert.equal((oversizedImgRes.body as {code: string}).code, 'IMAGE_TOO_LARGE');

  // 6. Rate limiter check (30 requests allowed, 31st blocked)
  const testIp = '192.0.2.77';
  for (let i = 0; i < 30; i++) {
    assert.equal(checkRateLimit(testIp), true);
  }
  assert.equal(checkRateLimit(testIp), false);

  // 7. Free-Tier model selection & paid/deprecated model block checks
  const prevModel = process.env.GEMINI_MODEL;
  try {
    delete process.env.GEMINI_MODEL;
    assert.equal(getSelectedModel(), 'gemini-3.1-flash-lite');

    process.env.GEMINI_MODEL = 'gemini-4-neon';
    assert.equal(
      getSelectedModel(),
      'gemini-3.1-flash-lite',
      'Paid-only model override must fall back to Free-Tier default'
    );

    process.env.GEMINI_MODEL = 'gemini-2.0-flash';
    assert.equal(
      getSelectedModel(),
      'gemini-3.1-flash-lite',
      'Deprecated model override must fall back to Free-Tier default'
    );

    process.env.GEMINI_MODEL = 'gemini-4-hydrogen';
    assert.equal(getSelectedModel(), 'gemini-4-hydrogen');
  } finally {
    if (prevModel === undefined) {
      delete process.env.GEMINI_MODEL;
    } else {
      process.env.GEMINI_MODEL = prevModel;
    }
    clearServerAnalysisCacheForTests();
  }

  // 8. Built-in sample demo fallback completeness & verbatim grounding checks
  for (const scenario of SAMPLE_SCENARIOS) {
    const demo = getSampleDemoResult(scenario.id);
    assert.ok(demo, `Missing sample demo for ${scenario.id}`);
    assert.equal(demo.isSampleDemo, true);
    for (const rf of demo.redFlags) {
      assert.ok(
        groundEvidenceInTranscript(rf.evidence, scenario.transcript),
        `Sample demo redFlag evidence not verbatim in ${scenario.id}: ${rf.evidence}`
      );
    }
    for (const t of demo.manipulationTactics) {
      assert.ok(
        groundEvidenceInTranscript(t.evidence, scenario.transcript),
        `Sample demo tactic evidence not verbatim in ${scenario.id}: ${t.evidence}`
      );
    }
  }

  console.log('ALL DETERMINISTIC VALIDATION, GROUNDING, AND FREE-TIER CHECKS PASSED');
}

runDeterministicChecks().catch((err) => {
  console.error(err);
  process.exit(1);
});
