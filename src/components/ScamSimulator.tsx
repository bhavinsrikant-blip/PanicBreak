import {ArrowRight, Eye, FlaskConical, ShieldCheck} from 'lucide-react';
import {SAMPLE_SCENARIOS, type ScamScenario} from '../data/scamData';
import SpotlightCard from './SpotlightCard';

const SPOTLIGHT_SIMULATOR_STYLE = {
  '--spotlight-card-surface': 'rgba(15, 23, 42, 0.85)',
  '--spotlight-card-border': 'rgba(56, 189, 248, 0.22)',
} as React.CSSProperties;

interface ScamSimulatorProps {
  onSelectScenario: (scenario: ScamScenario) => void;
  onPreviewSampleDemo: (scenario: ScamScenario) => void;
}

export function ScamSimulator({
  onSelectScenario,
  onPreviewSampleDemo,
}: ScamSimulatorProps) {
  return (
    <section
      aria-labelledby="simulator-heading"
      className="mx-auto max-w-5xl space-y-8"
    >
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-sm font-medium text-yellow-400">
          <FlaskConical className="h-5 w-5" />
          <span>Interactive Scam Simulator</span>
        </div>
        <h1
          id="simulator-heading"
          className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
        >
          Practise spotting hook-stage manipulation
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          Choose a realistic scenario below to load it into the AI Conversation
          Analyser for live Gemini evaluation, or preview a clearly labelled
          offline sample demo briefing without using API quota.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {SAMPLE_SCENARIOS.map((scenario) => (
          <SpotlightCard
            key={scenario.id}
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
            style={SPOTLIGHT_SIMULATOR_STYLE}
            className="flex flex-col justify-between backdrop-blur-md !p-6 !rounded-2xl"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                <span
                  className={
                    scenario.isBenignExample
                      ? 'text-emerald-400'
                      : 'text-yellow-400'
                  }
                >
                  {scenario.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{scenario.interactionType}</span>
                <span aria-hidden="true">·</span>
                <span>{scenario.claimedIdentity}</span>
              </div>

              <h2 className="mt-2.5 font-display text-xl font-bold text-white">
                {scenario.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {scenario.summary}
              </p>

              <div className="mt-4 rounded-xl border border-slate-800 bg-[#080E1A] p-3.5 text-xs leading-relaxed text-slate-400 line-clamp-4">
                {scenario.transcript}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={() => onSelectScenario(scenario)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-yellow-300"
              >
                {scenario.isBenignExample ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : null}
                <span>Load into AI Analyser</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onPreviewSampleDemo(scenario)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/50 hover:text-sky-200 whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Sample Demo (Not AI)</span>
              </button>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
