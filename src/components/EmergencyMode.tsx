import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  PauseCircle,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  ShieldCheck,
  Siren,
  WifiOff,
} from 'lucide-react';
import {useRef, useState} from 'react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import Stepper, {Step} from './Stepper';

interface EmergencyModeProps {
  onGoToAnalyser: () => void;
  defaultActivated?: boolean;
}

export function EmergencyMode({
  onGoToAnalyser,
  defaultActivated = true,
}: EmergencyModeProps) {
  const [stepperResetKey, setStepperResetKey] = useState(0);
  const [activeStepNumber, setActiveStepNumber] = useState(1);
  const [completedFlow, setCompletedFlow] = useState(false);
  const stepperSectionRef = useRef<HTMLDivElement | null>(null);
  const isOnline = useOnlineStatus();

  const handleRestartEmergencyFlow = () => {
    setCompletedFlow(false);
    setActiveStepNumber(1);
    setStepperResetKey((prev) => prev + 1);
    stepperSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      aria-labelledby="emergency-headline"
      className="mx-auto max-w-4xl space-y-6"
    >
      {/* Hero Emergency Intervention Card */}
      <div className="rounded-2xl border border-red-500/45 bg-[#111827] p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-red-300">
          <AlertOctagon className="h-5 w-5 text-red-400" />
          <span>Emergency Scam Intervention</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-300">Works 100% offline</span>
        </div>

        <h1
          id="emergency-headline"
          className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
        >
          Are you being pressured right now?
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          Take one slow breath. Scammers try to keep you rushed, frightened,
          and isolated so you act before checking. You do not owe anyone on the
          phone an instant transfer or an OTP.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleRestartEmergencyFlow}
            className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-red-500 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <PhoneCall className="h-5 w-5 shrink-0" />
            <span>I AM ON A SUSPICIOUS CALL</span>
          </button>

          <button
            type="button"
            onClick={onGoToAnalyser}
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-yellow-400 px-6 py-3.5 text-base font-bold text-slate-950 transition-colors hover:bg-yellow-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <span>ANALYSE WHAT THE CALLER SAID</span>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </button>
        </div>

        {!isOnline && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-950/45 p-3.5 text-sm text-amber-200">
            <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Offline notice: This 4-step emergency guide and all helpline
              numbers are stored on your device. Reconnect when you want live
              Gemini AI transcript analysis.
            </span>
          </div>
        )}
      </div>

      {/* 4-Step Emergency Action Stepper */}
      <div
        ref={stepperSectionRef}
        id="emergency-stepper-section"
        data-activated={defaultActivated ? 'true' : 'false'}
        className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5 sm:p-8"
      >
        <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <PauseCircle className="mt-0.5 h-6 w-6 shrink-0 text-yellow-400" />
            <div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                4-Step Immediate Emergency Guide
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Move calmly through each step in order. You can tap any step or
                use Continue below.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-sky-400">
            {completedFlow ? '4 / 4 completed' : `Step ${activeStepNumber} of 4`}
          </span>
        </div>

        <Stepper
          key={stepperResetKey}
          initialStep={1}
          step={undefined}
          renderStepIndicator={undefined}
          onStepChange={(stepNumber: number) => {
            setCompletedFlow(false);
            setActiveStepNumber(stepNumber);
          }}
          onFinalStepCompleted={() => setCompletedFlow(true)}
          backButtonText="Back"
          nextButtonText="Continue"
          completeButtonText="Finish"
          theme="dark"
          accentColor="#38bdf8"
          width={1200}
          radius={16}
          style={undefined}
          completedContent={
            <div className="space-y-4 rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                <div>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    Emergency Intervention Steps Completed
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    You paused, disconnected from pressure, verified
                    independently, and reviewed reporting channels. If you still
                    have the message or call notes, inspect them calmly in the
                    AI Analyser—or review these steps again anytime.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRestartEmergencyFlow}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-sky-400/50 hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4 text-sky-400" />
                  <span>Review Steps Again</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToAnalyser}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-yellow-300"
                >
                  <span>ANALYSE WHAT THE CALLER SAID</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          }
        >
          <Step title="STOP">
            <div className="space-y-4 rounded-xl border border-red-500/35 bg-[#080E1A] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-red-400">
                <AlertOctagon className="h-5 w-5 shrink-0" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">
                  STEP 1 — STOP
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Freeze all transfers, codes, and access immediately
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  <span>Stop the conversation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  <span>Do not transfer money.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  <span>Do not share OTPs, passwords or banking information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  <span>Do not install remote-access applications.</span>
                </li>
              </ul>
            </div>
          </Step>

          <Step title="DISCONNECT">
            <div className="space-y-4 rounded-xl border border-amber-500/35 bg-[#080E1A] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-amber-400">
                <PhoneOff className="h-5 w-5 shrink-0" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">
                  STEP 2 — DISCONNECT
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Break the caller&apos;s live control over you
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>End the suspicious call or interaction if safe.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>Stop screen sharing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>
                    Do not follow links or instructions sent by the suspicious
                    contact.
                  </span>
                </li>
              </ul>
            </div>
          </Step>

          <Step title="VERIFY">
            <div className="space-y-4 rounded-xl border border-sky-500/35 bg-[#080E1A] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-sky-400">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">
                  STEP 3 — VERIFY
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Check independently outside their channel
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>
                    Independently contact the person, bank or organisation using
                    a trusted official number.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>
                    Do not use contact details supplied by the suspicious
                    caller.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>Ask a trusted person for help if necessary.</span>
                </li>
              </ul>
            </div>
          </Step>

          <Step title="REPORT">
            <div className="space-y-4 rounded-xl border border-emerald-500/35 bg-[#080E1A] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <Siren className="h-5 w-5 shrink-0" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">
                  STEP 4 — REPORT
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Act quickly if money, credentials, or safety are at risk
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>
                    If money has been lost, contact India&apos;s cyber fraud
                    helpline{' '}
                    <strong className="font-mono text-white">1930</strong>{' '}
                    immediately.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>
                    Report cybercrime at{' '}
                    <a
                      href="https://www.cybercrime.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-yellow-400 underline underline-offset-4 hover:text-yellow-300"
                    >
                      https://www.cybercrime.gov.in/
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>
                    For immediate physical danger, call{' '}
                    <strong className="font-mono text-white">112</strong>.
                  </span>
                </li>
              </ul>
            </div>
          </Step>
        </Stepper>
      </div>

      {/* Always-Visible Official Emergency Helplines (Never hidden behind animations or steps) */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-white">
          Official Emergency Helplines (Always Available Offline)
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-red-500/35 bg-red-950/25 p-4">
            <p className="text-xs font-semibold tracking-wide text-red-300">
              Financial Fraud Already Occurred
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
              Call 1930
            </p>
            <p className="mt-1 text-sm text-slate-300">
              National Cybercrime Helpline (India). Also report at{' '}
              <a
                href="https://www.cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-yellow-400 underline underline-offset-4 hover:text-yellow-300"
              >
                cybercrime.gov.in
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/35 bg-amber-950/25 p-4">
            <p className="text-xs font-semibold tracking-wide text-amber-300">
              Immediate Physical Danger
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
              Call 112
            </p>
            <p className="mt-1 text-sm text-slate-300">
              National Emergency Response Support System for urgent physical
              safety threats.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
