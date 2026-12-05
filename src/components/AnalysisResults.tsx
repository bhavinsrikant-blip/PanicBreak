import {
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  HelpCircle,
  Info,
  LifeBuoy,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {useEffect, useMemo, useState, type ReactElement} from 'react';
import type {RiskLevel, ScamAnalysisResult} from '../types/analysis';
import AnimatedList from './AnimatedList';
import SpotlightCard from './SpotlightCard';

interface AnalysisResultsProps {
  result: ScamAnalysisResult;
  onAnalyseAnother: () => void;
  onReturnToEmergency: () => void;
}

type FindingCategory =
  | 'all'
  | 'redFlags'
  | 'tactics'
  | 'actions'
  | 'verification';

interface FindingItem {
  id: string;
  category: Exclude<FindingCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  meta: string;
  fullText: string;
  evidence?: string;
  recommendedAction?: string;
  icon: ReactElement;
}

const ACTION_SPOTLIGHT_STYLE = {
  '--spotlight-card-surface': 'rgba(15, 23, 42, 0.85)',
  '--spotlight-card-border': 'rgba(56, 189, 248, 0.22)',
} as React.CSSProperties;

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
  const [activeFilter, setActiveFilter] = useState<FindingCategory>('all');
  const meta = RISK_META[result.riskLevel];
  const RiskIcon = meta.icon;

  const immediateNextStep =
    result.immediateActions[0] ??
    'Pause before taking any action. Do not transfer money, share OTPs, or trust caller ID alone.';

  const allFindings = useMemo<FindingItem[]>(() => {
    const items: FindingItem[] = [];

    result.redFlags.forEach((flag, idx) => {
      items.push({
        id: `flag-${idx}`,
        category: 'redFlags',
        categoryLabel: 'Red Flag & Evidence',
        title: flag.signal,
        description: flag.explanation,
        meta:
          result.riskLevel === 'CRITICAL' || result.riskLevel === 'HIGH'
            ? 'HIGH'
            : 'FLAG',
        fullText: flag.explanation,
        evidence: flag.evidence,
        icon: <AlertOctagon className="h-4 w-4 text-red-400" />,
      });
    });

    result.manipulationTactics.forEach((item, idx) => {
      const icon =
        item.riskLevel === 'CRITICAL' ? (
          <AlertOctagon className="h-4 w-4 text-red-400" />
        ) : item.riskLevel === 'HIGH' ? (
          <AlertTriangle className="h-4 w-4 text-orange-400" />
        ) : (
          <AlertTriangle className="h-4 w-4 text-amber-400" />
        );

      items.push({
        id: `tactic-${idx}`,
        category: 'tactics',
        categoryLabel: 'Detected Manipulation Tactic',
        title: item.tactic,
        description: item.explanation,
        meta: item.riskLevel,
        fullText: item.explanation,
        evidence: item.evidence,
        recommendedAction: item.recommendedAction,
        icon,
      });
    });

    result.immediateActions.forEach((action, idx) => {
      items.push({
        id: `action-${idx}`,
        category: 'actions',
        categoryLabel: 'Immediate Protective Action',
        title: action,
        description:
          idx === 0
            ? 'Priority protective action to stop financial or code loss'
            : 'Immediate defensive step',
        meta: idx === 0 ? 'IMMEDIATE' : 'ACTION',
        fullText: action,
        icon: <ShieldCheck className="h-4 w-4 text-emerald-400" />,
      });
    });

    result.verificationSteps.forEach((step, idx) => {
      items.push({
        id: `verify-${idx}`,
        category: 'verification',
        categoryLabel: 'Independent Verification',
        title: step,
        description: 'Check independently outside the suspicious channel',
        meta: 'VERIFY',
        fullText: step,
        icon: <CheckCircle2 className="h-4 w-4 text-sky-400" />,
      });
    });

    return items;
  }, [result]);

  const filteredFindings = useMemo(() => {
    if (activeFilter === 'all') return allFindings;
    return allFindings.filter((item) => item.category === activeFilter);
  }, [allFindings, activeFilter]);

  const [selectedFinding, setSelectedFinding] = useState<FindingItem | null>(
    () => filteredFindings[0] ?? null
  );

  useEffect(() => {
    setSelectedFinding(filteredFindings[0] ?? null);
  }, [filteredFindings]);

  const filterTabs: {id: FindingCategory; label: string; count: number}[] = [
    {id: 'all', label: 'All Findings', count: allFindings.length},
    {id: 'redFlags', label: 'Red Flags', count: result.redFlags.length},
    {
      id: 'tactics',
      label: 'Tactics',
      count: result.manipulationTactics.length,
    },
    {
      id: 'actions',
      label: 'Actions',
      count: result.immediateActions.length,
    },
    {
      id: 'verification',
      label: 'Verification',
      count: result.verificationSteps.length,
    },
  ];

  const handleCopySafetyInstructions = async () => {
    const lines = [
      result.isSampleDemo
        ? `PANICBREAK FICTIONAL SAMPLE DEMO (${meta.label} — NOT LIVE AI ANALYSIS)`
        : `PANICBREAK SAFETY BRIEFING (${meta.label})`,
      `Category: ${result.scamCategory}`,
      '',
      `Summary: ${result.summary}`,
      '',
      ...(result.extractedText
        ? [
            'EXTRACTED SCREENSHOT TEXT:',
            result.extractedText,
            '',
          ]
        : []),
      ...(result.manipulationTactics.length > 0
        ? [
            'DETECTED MANIPULATION TACTICS:',
            ...result.manipulationTactics.map(
              (t, i) =>
                `${i + 1}. ${t.tactic} [${t.riskLevel}] — Evidence: "${t.evidence}" | Action: ${t.recommendedAction}`
            ),
            '',
          ]
        : []),
      'IMMEDIATE PROTECTIVE ACTIONS:',
      ...result.immediateActions.map((step, i) => `${i + 1}. ${step}`),
      '',
      'INDEPENDENT VERIFICATION STEPS:',
      ...result.verificationSteps.map((step, i) => `${i + 1}. ${step}`),
      '',
      'If financial fraud occurred, call 1930 or report at https://cybercrime.gov.in/.',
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
      {result.isSampleDemo && (
        <div
          role="note"
          className="rounded-2xl border border-sky-400/50 bg-sky-950/50 p-4 sm:p-5 text-sm text-sky-100"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" />
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                Fictional Sample Demo Output (Not Live Gemini AI Analysis)
              </p>
              <p className="mt-1 leading-relaxed text-sky-200">
                You are viewing a pre-written educational walkthrough for{' '}
                <strong className="text-white">
                  {result.sampleScenarioTitle ?? 'this built-in sample scenario'}
                </strong>
                . No Gemini API quota was used. To test real text or
                screenshots with live AI, return to the Analyser when quota is
                available.
              </p>
            </div>
          </div>
        </div>
      )}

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

      {/* Extracted Text from Uploaded Screenshot (if applicable) */}
      {result.extractedText && (
        <div className="rounded-2xl border border-sky-500/30 bg-[#0B1120] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-sky-300">
            <FileText className="h-4 w-4 text-sky-400" />
            <span>Text Extracted from Uploaded Screenshot</span>
          </div>
          <p className="mt-2.5 whitespace-pre-wrap rounded-xl border border-slate-800 bg-[#080E1A] p-4 font-mono text-xs leading-relaxed text-slate-200">
            {result.extractedText}
          </p>
        </div>
      )}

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
        <SpotlightCard
          theme="dark"
          spotlightColor="#38bdf8"
          intensity={0.15}
          spotlightSize={240}
          softness={0.7}
          shape="circle"
          borderGlow={0.6}
          proximity={80}
          smoothing={0.3}
          grain={0}
          ambient={false}
          flare={true}
          style={ACTION_SPOTLIGHT_STYLE}
          className="backdrop-blur-md !p-6 !rounded-2xl"
        >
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
        </SpotlightCard>

        <SpotlightCard
          theme="dark"
          spotlightColor="#38bdf8"
          intensity={0.15}
          spotlightSize={240}
          softness={0.7}
          shape="circle"
          borderGlow={0.6}
          proximity={80}
          smoothing={0.3}
          grain={0}
          ambient={false}
          flare={true}
          style={ACTION_SPOTLIGHT_STYLE}
          className="backdrop-blur-md !p-6 !rounded-2xl"
        >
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
        </SpotlightCard>
      </div>

      {/* Interactive Findings & Evidence Explorer using React Bits AnimatedList */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-5 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              Interactive Findings &amp; Evidence Breakdown
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Select any item below to inspect full Gemini evidence, tactics,
              and verification guidance.
            </p>
          </div>
          <span className="font-mono text-xs text-sky-400">
            {filteredFindings.length} item
            {filteredFindings.length === 1 ? '' : 's'} shown
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter analysis findings"
          className="mt-4 flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-sky-400/60 bg-sky-500/15 text-sky-300'
                    : 'border-slate-700 bg-[#080E1A] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Empty Red-Flags Banner when no red flags detected */}
        {result.redFlags.length === 0 &&
          (activeFilter === 'all' || activeFilter === 'redFlags') && (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-sm text-emerald-100">
              No clear social-engineering red flags were detected in the
              supplied excerpt. Always stay cautious if anyone later asks for
              money, OTPs, or secrecy.
            </div>
          )}

        {filteredFindings.length > 0 ? (
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <AnimatedList
                key={`${result.scamCategory}-${activeFilter}-${filteredFindings.length}`}
                items={filteredFindings}
                animation="pop"
                theme="dark"
                accentColor="#38bdf8"
                width={1200}
                maxHeight={360}
                initialSelectedIndex={0}
                onItemSelect={(item: FindingItem) => setSelectedFinding(item)}
                renderItem={undefined}
                style={undefined}
              />
            </div>

            {/* Un-truncated Selected Item Detail & Evidence Panel */}
            <div
              aria-live="polite"
              className="rounded-xl border border-slate-800 bg-[#080E1A]/95 p-5 lg:col-span-5"
            >
              {selectedFinding ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                      {selectedFinding.icon}
                      <span>{selectedFinding.categoryLabel}</span>
                    </span>
                    <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-200">
                      {selectedFinding.meta}
                    </span>
                  </div>

                  <h4 className="font-display text-base font-bold leading-snug text-white">
                    {selectedFinding.title}
                  </h4>

                  {selectedFinding.evidence && (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                        Matched Evidence
                      </p>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-amber-200">
                        “{selectedFinding.evidence}”
                      </p>
                    </div>
                  )}

                  <p className="text-sm leading-relaxed text-slate-300">
                    {selectedFinding.fullText}
                  </p>

                  {selectedFinding.recommendedAction && (
                    <div className="rounded-lg border border-emerald-500/35 bg-emerald-950/20 px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        Recommended Action
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-100">
                        {selectedFinding.recommendedAction}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  Select an item from the list to view full details.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#0B1120] p-4 text-sm text-slate-300">
            No items were returned for this category in the current analysis.
          </div>
        )}
      </div>

      {/* Model Limitations & Uncertainty */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6">
        <div className="flex items-center gap-2.5">
          <Info className="h-5 w-5 text-slate-400" />
          <h3 className="font-display text-base font-bold text-slate-100">
            Analysis Limitations &amp; What AI Cannot Verify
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
