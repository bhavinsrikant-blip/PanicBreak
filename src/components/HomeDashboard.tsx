import {
  AlertOctagon,
  ArrowRight,
  CheckSquare,
  FlaskConical,
  PhoneCall,
  ShieldCheck,
  Square,
} from 'lucide-react';
import {useState} from 'react';
import {
  QUICK_SAFETY_CHECKLIST,
  SAMPLE_SCENARIOS,
  type ScamScenario,
} from '../data/scamData';
import type {
  ClaimedIdentity,
  InteractionType,
  ScamAnalysisResult,
} from '../types/analysis';
import {ConversationAnalyser} from './ConversationAnalyser';
import DecryptedText from './DecryptedText';
import {PWAInstallButton} from './PWAInstallButton';
import SpotlightCard from './SpotlightCard';

const SPOTLIGHT_SURFACE_STYLE = {
  '--spotlight-card-surface': 'rgba(15, 23, 42, 0.84)',
  '--spotlight-card-border': 'rgba(56, 189, 248, 0.22)',
} as React.CSSProperties;

const SCENARIO_SPOTLIGHT_STYLE = {
  '--spotlight-card-surface': 'rgba(11, 17, 32, 0.92)',
  '--spotlight-card-border': 'rgba(56, 189, 248, 0.2)',
} as React.CSSProperties;

interface HomeDashboardProps {
  transcript: string;
  interactionType: InteractionType;
  claimedIdentity: ClaimedIdentity;
  onChangeTranscript: (value: string) => void;
  onChangeInteractionType: (value: InteractionType) => void;
  onChangeClaimedIdentity: (value: ClaimedIdentity) => void;
  onAnalysisSuccess: (result: ScamAnalysisResult) => void;
  onOpenEmergency: () => void;
  onOpenVerification: () => void;
  onOpenScamDrills: () => void;
  onSelectScenario: (scenario: ScamScenario) => void;
  onPreviewSampleDemo: (scenario: ScamScenario) => void;
}

export function HomeDashboard({
  transcript,
  interactionType,
  claimedIdentity,
  onChangeTranscript,
  onChangeInteractionType,
  onChangeClaimedIdentity,
  onAnalysisSuccess,
  onOpenEmergency,
  onOpenVerification,
  onOpenScamDrills,
  onSelectScenario,
  onPreviewSampleDemo,
}: HomeDashboardProps) {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      {/* Above-the-fold Hero + Immediate Emergency Trigger */}
      <section
        aria-labelledby="hero-heading"
        className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
      >
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A]/82 backdrop-blur-md p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="mb-3">
              <DecryptedText
                text="PAUSE. VERIFY. PROTECT."
                animateOn="inViewHover"
                effect="scramble"
                sequential={true}
                revealDirection="start"
                speed={60}
                maxIterations={10}
                hoverRadius={100}
                scrambleColor="#38bdf8"
                loop={false}
                loopDelay={2000}
                useOriginalCharsOnly={false}
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
                parentClassName="font-display text-lg font-extrabold tracking-[0.08em] sm:text-2xl lg:text-[1.65rem] leading-tight select-none"
                className="text-yellow-400"
                encryptedClassName="font-mono text-sky-400"
              />
            </div>
            <h1
              id="hero-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] [text-wrap:balance]"
            >
              Stop a scam before money or codes are lost.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              PanicBreak spots social-engineering pressure in suspicious calls,
              WhatsApp chats, and SMS alerts—and guides you step by step to
              regain control.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-red-500 active:scale-[0.99] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              <PhoneCall className="h-4 w-4 shrink-0" />
              <span>I AM ON A SUSPICIOUS CALL</span>
            </button>

            <button
              type="button"
              onClick={onOpenVerification}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-yellow-400/50 hover:bg-slate-800 whitespace-nowrap"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Verification Guide</span>
            </button>

            <PWAInstallButton />
          </div>
        </div>

        {/* Right Column: Quick Safety Checklist */}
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
          style={SPOTLIGHT_SURFACE_STYLE}
          className="flex flex-col justify-between backdrop-blur-md !p-6 sm:!p-8 !rounded-2xl lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">
                60-Second Safety Checklist
              </h2>
              <span className="font-mono text-xs font-medium tabular-nums text-slate-400">
                {checkedItems.length} / {QUICK_SAFETY_CHECKLIST.length}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              If someone is rushing you right now, check these four rules first.
            </p>

            <ul className="mt-5 divide-y divide-slate-800/80">
              {QUICK_SAFETY_CHECKLIST.map((item) => {
                const checked = checkedItems.includes(item.id);
                return (
                  <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      aria-pressed={checked}
                      className="flex w-full items-start gap-3 rounded-lg p-1.5 text-left transition-colors hover:bg-slate-900/70"
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                      )}
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            checked ? 'text-emerald-300' : 'text-slate-100'
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                          {item.sublabel}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-5 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex w-full min-h-[44px] items-center justify-between rounded-xl border border-red-500/35 bg-red-950/25 px-4 py-2.5 text-xs font-semibold text-red-200 transition-colors hover:bg-red-950/50"
            >
              <span className="flex items-center gap-2">
                <AlertOctagon className="h-4 w-4 text-red-400" />
                Open Offline 4-Step Emergency Plan
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </SpotlightCard>
      </section>

      {/* Primary Conversation Analyser Workspace */}
      <ConversationAnalyser
        transcript={transcript}
        interactionType={interactionType}
        claimedIdentity={claimedIdentity}
        onChangeTranscript={onChangeTranscript}
        onChangeInteractionType={onChangeInteractionType}
        onChangeClaimedIdentity={onChangeClaimedIdentity}
        onAnalysisSuccess={onAnalysisSuccess}
        onOpenEmergency={onOpenEmergency}
        onOpenScamDrills={onOpenScamDrills}
      />

      {/* Sample Scenarios Strip */}
      <section
        aria-labelledby="home-samples-heading"
        className="rounded-2xl border border-slate-800 bg-[#0F172A]/82 backdrop-blur-md p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-yellow-400">
              <FlaskConical className="h-4 w-4" />
              <span>Interactive Scam Simulator</span>
            </div>
            <h2
              id="home-samples-heading"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              Try a sample scenario with live Gemini AI
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenScamDrills}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-semibold text-yellow-400 hover:text-yellow-300 whitespace-nowrap"
          >
            View all {SAMPLE_SCENARIOS.length} scenarios
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_SCENARIOS.slice(0, 4).map((scenario) => (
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
              style={SCENARIO_SPOTLIGHT_STYLE}
              className="flex flex-col justify-between !p-4 !rounded-xl"
            >
              <div>
                <p className="text-xs font-medium text-yellow-400">
                  {scenario.categoryLabel}
                </p>
                <p className="mt-1.5 font-display text-sm font-bold text-white">
                  {scenario.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 line-clamp-3">
                  {scenario.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onSelectScenario(scenario)}
                  className="inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-700/80 bg-[#080E1A]/90 px-3 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-yellow-400/60 hover:text-yellow-300"
                >
                  <span>Load in analyser</span>
                  <ArrowRight className="h-3.5 w-3.5 text-yellow-400" />
                </button>
                <button
                  type="button"
                  onClick={() => onPreviewSampleDemo(scenario)}
                  className="inline-flex min-h-[36px] w-full items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-[11px] font-medium text-sky-300 transition-colors hover:border-sky-400/50 hover:text-sky-200"
                >
                  View Sample Demo (Not AI)
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
