import {
  AlertOctagon,
  FlaskConical,
  Home,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {AnalysisResults} from './components/AnalysisResults';
import {
  BackgroundCanvas,
  type BackgroundIntensity,
} from './components/BackgroundCanvas';
import {ConversationAnalyser} from './components/ConversationAnalyser';
import {EmergencyMode} from './components/EmergencyMode';
import {HomeDashboard} from './components/HomeDashboard';
import {OfflineBanner} from './components/OfflineBanner';
import {ScamSimulator} from './components/ScamSimulator';
import {VerificationCentre} from './components/VerificationCentre';
import {getSampleDemoResult, type ScamScenario} from './data/scamData';
import type {
  ClaimedIdentity,
  InteractionType,
  ScamAnalysisResult,
} from './types/analysis';

type ActiveView =
  | 'home'
  | 'emergency'
  | 'analyser'
  | 'results'
  | 'verify'
  | 'simulator';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [emergencyActivated, setEmergencyActivated] = useState(false);

  // Shared analyser form state (kept in memory only, never persisted to localStorage)
  const [transcript, setTranscript] = useState('');
  const [interactionType, setInteractionType] = useState<InteractionType>(
    'Phone call transcript'
  );
  const [claimedIdentity, setClaimedIdentity] =
    useState<ClaimedIdentity>('Unknown');
  const [analysisResult, setAnalysisResult] =
    useState<ScamAnalysisResult | null>(null);
  const [autoFocusCounter, setAutoFocusCounter] = useState(0);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [activeView]);

  const navigateTo = (view: ActiveView) => {
    setActiveView(view);
  };

  const openEmergency = (activateSteps = false) => {
    setEmergencyActivated(activateSteps);
    setActiveView('emergency');
  };

  const handleAnalysisSuccess = (result: ScamAnalysisResult) => {
    setAnalysisResult(result);
    setActiveView('results');
  };

  const handleSelectScenario = (scenario: ScamScenario) => {
    setTranscript(scenario.transcript);
    setInteractionType(scenario.interactionType);
    setClaimedIdentity(scenario.claimedIdentity);
    setAnalysisResult(null);
    setAutoFocusCounter((c) => c + 1);
    setActiveView('analyser');
  };

  const handlePreviewSampleDemo = (scenario: ScamScenario) => {
    const demoResult = getSampleDemoResult(scenario.id);
    if (!demoResult) {
      handleSelectScenario(scenario);
      return;
    }
    setTranscript(scenario.transcript);
    setInteractionType(scenario.interactionType);
    setClaimedIdentity(scenario.claimedIdentity);
    setAnalysisResult(demoResult);
    setActiveView('results');
  };

  const handleAnalyseAnother = () => {
    setAnalysisResult(null);
    setAutoFocusCounter((c) => c + 1);
    setActiveView('analyser');
  };

  const backgroundIntensity: BackgroundIntensity =
    activeView === 'home'
      ? 'prominent'
      : activeView === 'emergency'
        ? 'off'
        : 'subtle';

  return (
    <div className="relative flex min-h-screen flex-col text-slate-50">
      <BackgroundCanvas intensity={backgroundIntensity} />

      {/* Top Bar (3-zone contract) */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#080E1A]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <svg
              aria-hidden="true"
              className="h-7 w-7 shrink-0"
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                d="M32 6L10 15.5V31.5C10 45.2 19.4 58.1 32 61.5C44.6 58.1 54 45.2 54 31.5V15.5L32 6Z"
                fill="#111B33"
                stroke="#FACC15"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <rect x="24" y="23" width="5.5" height="19" rx="2" fill="#FACC15" />
              <rect x="34.5" y="23" width="5.5" height="19" rx="2" fill="#FACC15" />
            </svg>
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              PANICBREAK
            </span>
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'home'
                  ? 'text-yellow-400 underline underline-offset-8 decoration-2'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => navigateTo('analyser')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'analyser' || activeView === 'results'
                  ? 'text-yellow-400 underline underline-offset-8 decoration-2'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Analyser
            </button>
            <button
              type="button"
              onClick={() => navigateTo('verify')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'verify'
                  ? 'text-yellow-400 underline underline-offset-8 decoration-2'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Verify Guide
            </button>
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'simulator'
                  ? 'text-yellow-400 underline underline-offset-8 decoration-2'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Scam Drills
            </button>
          </nav>

          {/* Zone 3: 1 primary Emergency action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openEmergency(true)}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 ${
                activeView === 'emergency'
                  ? 'bg-yellow-400 text-slate-950'
                  : 'bg-red-600 text-white hover:bg-red-500'
              }`}
            >
              <AlertOctagon className="h-4 w-4 shrink-0" />
              <span>Emergency Help</span>
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-20">
        <OfflineBanner onOpenEmergency={() => openEmergency(true)} />
      </div>

      {/* Main Content Viewport */}
      <main className="relative z-10 flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-10 md:pb-12">
        {activeView === 'home' && (
          <HomeDashboard
            transcript={transcript}
            interactionType={interactionType}
            claimedIdentity={claimedIdentity}
            onChangeTranscript={setTranscript}
            onChangeInteractionType={setInteractionType}
            onChangeClaimedIdentity={setClaimedIdentity}
            onAnalysisSuccess={handleAnalysisSuccess}
            onOpenEmergency={() => openEmergency(true)}
            onOpenVerification={() => navigateTo('verify')}
            onOpenScamDrills={() => navigateTo('simulator')}
            onSelectScenario={handleSelectScenario}
            onPreviewSampleDemo={handlePreviewSampleDemo}
          />
        )}

        {activeView === 'emergency' && (
          <EmergencyMode
            defaultActivated={emergencyActivated}
            onGoToAnalyser={() => {
              setAutoFocusCounter((c) => c + 1);
              navigateTo('analyser');
            }}
          />
        )}

        {activeView === 'analyser' && (
          <div className="mx-auto max-w-4xl">
            <ConversationAnalyser
              transcript={transcript}
              interactionType={interactionType}
              claimedIdentity={claimedIdentity}
              onChangeTranscript={setTranscript}
              onChangeInteractionType={setInteractionType}
              onChangeClaimedIdentity={setClaimedIdentity}
              onAnalysisSuccess={handleAnalysisSuccess}
              onOpenEmergency={() => openEmergency(true)}
              onOpenScamDrills={() => navigateTo('simulator')}
              autoFocusTrigger={autoFocusCounter}
            />
          </div>
        )}

        {activeView === 'results' && analysisResult && (
          <AnalysisResults
            result={analysisResult}
            onAnalyseAnother={handleAnalyseAnother}
            onReturnToEmergency={() => openEmergency(true)}
          />
        )}

        {activeView === 'results' && !analysisResult && (
          <div className="mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-[#0F172A] p-8 text-center">
            <h2 className="font-display text-xl font-bold text-white">
              No analysis loaded yet
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Paste a suspicious conversation or test a sample scenario first.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('analyser')}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-slate-950"
            >
              Go to AI Analyser
            </button>
          </div>
        )}

        {activeView === 'verify' && (
          <VerificationCentre
            onGoToAnalyser={() => navigateTo('analyser')}
            onGoToEmergency={() => openEmergency(true)}
          />
        )}

        {activeView === 'simulator' && (
          <ScamSimulator
            onSelectScenario={handleSelectScenario}
            onPreviewSampleDemo={handlePreviewSampleDemo}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 hidden md:block border-t border-slate-800/80 bg-[#080E1A]/85 px-6 py-8 text-xs text-slate-400 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-slate-200">
              PanicBreak — Pause. Verify. Protect.
            </p>
            <p className="mt-1">
              Raw transcripts are never stored by default. Guidance is
              educational and protective, not legal advice.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => openEmergency(true)}
              className="hover:text-yellow-400"
            >
              Emergency Help
            </button>
            <button
              type="button"
              onClick={() => navigateTo('verify')}
              className="hover:text-yellow-400"
            >
              Verification Guide
            </button>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-400"
            >
              cybercrime.gov.in (Helpline 1930)
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation (compact 56px height) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid h-14 grid-cols-5 border-t border-slate-800 bg-[#080E1A]/95 backdrop-blur-md md:hidden"
      >
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
            activeView === 'home' ? 'text-yellow-400' : 'text-slate-400'
          }`}
        >
          <Home className="h-4 w-4" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => openEmergency(true)}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
            activeView === 'emergency' ? 'text-red-400' : 'text-red-300'
          }`}
        >
          <AlertOctagon className="h-4 w-4" />
          <span>Emergency</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('analyser')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
            activeView === 'analyser' || activeView === 'results'
              ? 'text-yellow-400'
              : 'text-slate-400'
          }`}
        >
          <SearchCheck className="h-4 w-4" />
          <span>Analyse</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('verify')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
            activeView === 'verify' ? 'text-yellow-400' : 'text-slate-400'
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          <span>Verify</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('simulator')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
            activeView === 'simulator' ? 'text-yellow-400' : 'text-slate-400'
          }`}
        >
          <FlaskConical className="h-4 w-4" />
          <span>Drills</span>
        </button>
      </nav>
    </div>
  );
}
