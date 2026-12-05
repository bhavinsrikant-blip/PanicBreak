import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  Info,
  LifeBuoy,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {useState} from 'react';
import type {RiskLevel, ScamAnalysisResult} from '../types/analysis';

interface AnalysisResultsProps {
  result: ScamAnalysisResult;
  onAnalyseAnother: () => void;
  onReturnToEmergency: () => void;
}

const RISK_META: Record<
  RiskLevel,
  {
    label: string;
    meaning: string;
    containerClass: string;
    badgeClass: string;
    icon: typeof AlertOctagon;
  }
> = {
  CRITICAL: {
    label: 'CRITICAL RISK',
    meaning:
      'Strong evidence of immediate danger or an active attempt to obtain money or sensitive information.',
    containerClass: 'border-red-500/60 bg-red-950/35',
    badgeClass: 'bg-red-600 text-white',
    icon: AlertOctagon,
  },
  HIGH: {
    label: 'HIGH RISK',
    meaning: 'Multiple strong scam indicators observed in the text.',
    containerClass: 'border-orange-500/50 bg-orange-950/30',
    badgeClass: 'bg-orange-600 text-white',
    icon: AlertTriangle,
  },
  MEDIUM: {
    label: 'MEDIUM RISK',
    meaning: 'Suspicious indicators exist, but evidence is incomplete.',
    containerClass: 'border-amber-500/50 bg-amber-950/30',
    badgeClass: 'bg-amber-500 text-slate-950',
    icon: AlertCircle,
  },
  LOW: {
    label: 'LOW INDICATORS',
    meaning:
      'No strong scam indicators identified in the provided material. This does not guarantee the message is safe—still verify independently before acting.',
    containerClass: 'border-emerald-500/40 bg-emerald-950/25',
    badgeClass: 'bg-emerald-500 text-slate-950',
    icon: Info,
  },
  INCONCLUSIVE: {
    label: 'INCONCLUSIVE',
    meaning: 'Insufficient information provided to assess reliably.',
    containerClass: 'border-slate-600 bg-slate-900/70',
    badgeClass: 'bg-slate-600 text-white',
    icon: HelpCircle,
  },
};

export function AnalysisResults({
  result,
  onAnalyseAnother,
  onReturnToEmergency,
}: AnalysisResultsProps) {
  const [copied, setCopied] = useState(false);
  const meta = RISK_META[result.riskLevel];
  const RiskIcon = meta.icon;

  const immediateNextStep =
    result.immediateActions[0] ??
    'Pause before taking any action. Do not transfer money, share OTPs, or trust caller ID alone.';

  const handleCopySafetyInstructions = async () => {
    const lines = [
      `PANICBREAK SAFETY BRIEFING (${meta.label})`,
      `Category: ${result.scamCategory}`,
      '',
      `Summary: ${result.summary}`,
      '',
      'IMMEDIATE PROTECTIVE ACTIONS:',
      ...result.immediateActions.map((step, i) => `${i + 1}. ${step}`),
      '',
      'INDEPENDENT VERIFICATION STEPS:',
      ...result.verificationSteps.map((step, i) => `${i + 1}. ${step}`),
      '',
      'If financial fraud occurred, call 1930 or report at https://cybercrime.gov.in.',
      'If in immediate physical danger, call 112.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="results-heading"
      className="mx-auto max-w-5xl space-y-6"
    >
      {/* Top Risk Banner */}
      <div className={`rounded-2xl border p-6 sm:p-8 ${meta.containerClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 font-display text-xs font-extrabold tracking-wide ${meta.badgeClass}`}
            >
              <RiskIcon className="h-4 w-4" />
              {meta.label}
            </span>
            <span className="text-sm font-medium text-slate-200">
              {result.scamCategory}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <span>Assessment Confidence:</span>
            <span className="font-mono font-semibold text-white">
              {result.confidence}
            </span>
          </div>
        </div>

        <h2
          id="results-heading"
          className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl [text-wrap:balance]"
        >
          {meta.meaning}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-slate-200">
          {result.summary}
        </p>

        {/* Prominent Immediate Next Step Callout */}
        <div className="mt-6 rounded-xl border border-yellow-400/50 bg-[#080E1A]/90 p-5">
          <p className="text-xs font-semibold tracking-wide text-yellow-400">
            Your Immediate Next Step
          </p>
          <p className="mt-1.5 text-base font-semibold leading-relaxed text-white sm:text-lg">
            {immediateNextStep}
          </p>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={onAnalyseAnother}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-yellow-300 whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          Analyse another conversation
        </button>

        <button
          type="button"
          onClick={onReturnToEmergency}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-950/30 px-5 py-3 text-sm font-semibold text-red-200 transition-colors hover:bg-red-950/60 whitespace-nowrap"
        >
          <LifeBuoy className="h-4 w-4 text-red-400" />
          Return to emergency assistance
        </button>

        <button
          type="button"
          onClick={() => void handleCopySafetyInstructions()}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              <span>Safety Instructions Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-yellow-400" />
              <span>Copy safety instructions</span>
            </>
          )}
        </button>
      </div>

      {/* Two-Column Action Plan: Immediate Protective Actions & Verification Steps */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h3 className="font-display text-lg font-bold text-white">
              Immediate Protective Actions
            </h3>
          </div>
          <ol className="mt-4 space-y-3.5">
            {result.immediateActions.map((action, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 font-mono text-xs font-bold tabular-nums text-emerald-300">
                  {idx + 1}
                </span>
                <span className="leading-relaxed text-slate-200">{action}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
            <CheckCircle2 className="h-5 w-5 text-yellow-400" />
            <h3 className="font-display text-lg font-bold text-white">
              Independent Verification Steps
            </h3>
          </div>
          <ol className="mt-4 space-y-3.5">
            {result.verificationSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-yellow-400/15 font-mono text-xs font-bold tabular-nums text-yellow-300">
                  {idx + 1}
                </span>
                <span className="leading-relaxed text-slate-200">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Identified Red Flags & Evidence */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6 sm:p-8">
        <h3 className="font-display text-lg font-bold text-white">
          Evidence & Red Flags Identified
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Specific warning signals matched directly against the text you
          supplied.
        </p>

        {result.redFlags.length === 0 ? (
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#0B1120] p-4 text-sm text-slate-300">
            No clear social-engineering red flags were detected in the supplied
            excerpt. Always stay cautious if anyone later asks for money, OTPs,
            or secrecy.
          </div>
        ) : (
          <div className="mt-5 divide-y divide-slate-800">
            {result.redFlags.map((flag, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <p className="text-base font-semibold text-white">
                  {flag.signal}
                </p>
                <p className="mt-2 rounded-lg border border-slate-800 bg-[#080E1A] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-amber-300">
                  “{flag.evidence}”
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {flag.explanation}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Manipulation Tactics */}
        {result.manipulationTactics.length > 0 && (
          <div className="mt-6 border-t border-slate-800 pt-5">
            <h4 className="text-sm font-semibold text-slate-200">
              Psychological Manipulation Tactics Observed
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {result.manipulationTactics.map((tactic, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-800 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-200"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{tactic}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Model Limitations & Uncertainty */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6">
        <div className="flex items-center gap-2.5">
          <Info className="h-5 w-5 text-slate-400" />
          <h3 className="font-display text-base font-bold text-slate-100">
            Analysis Limitations & What AI Cannot Verify
          </h3>
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-400">
          {result.limitations.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onAnalyseAnother}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-yellow-400 hover:text-yellow-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Edit transcript or test another message
          </button>
        </div>
      </div>
    </section>
  );
}
