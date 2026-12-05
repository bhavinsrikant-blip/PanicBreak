import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  PauseCircle,
  PhoneCall,
  ShieldAlert,
  WifiOff,
} from 'lucide-react';
import {useState} from 'react';
import {EMERGENCY_STEPS} from '../data/scamData';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

interface EmergencyModeProps {
  onGoToAnalyser: () => void;
  defaultActivated?: boolean;
}

export function EmergencyMode({
  onGoToAnalyser,
  defaultActivated = false,
}: EmergencyModeProps) {
  const [activated, setActivated] = useState(defaultActivated);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const isOnline = useOnlineStatus();

  const toggleStep = (num: number) => {
    setCheckedSteps((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  return (
    <section
      aria-labelledby="emergency-headline"
      className="mx-auto max-w-4xl space-y-8"
    >
      {/* Hero Emergency Intervention Card */}
      <div className="rounded-2xl border border-red-500/40 bg-[#111827] p-6 sm:p-10">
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
            onClick={() => setActivated(true)}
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
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-950/40 p-3.5 text-sm text-amber-200">
            <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Offline notice: All 7 protective steps below are saved on your
              device. Reconnect to the internet when you want AI analysis of a
              transcript.
            </span>
          </div>
        )}
      </div>

      {/* Activated Immediate Protective Guidance */}
      {activated ? (
        <div
          aria-live="polite"
          className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <PauseCircle className="mt-0.5 h-6 w-6 shrink-0 text-yellow-400" />
              <div>
                <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                  Immediate Protective Steps
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Follow these steps in order. Tap any step to mark it complete.
                </p>
              </div>
            </div>
            <span className="font-mono text-sm font-medium tabular-nums text-yellow-400">
              {checkedSteps.length} / {EMERGENCY_STEPS.length} completed
            </span>
          </div>

          <ol className="mt-6 divide-y divide-slate-800/80">
            {EMERGENCY_STEPS.map((step) => {
              const isDone = checkedSteps.includes(step.number);
              return (
                <li key={step.number} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.number)}
                    aria-pressed={isDone}
                    className="flex w-full items-start gap-4 rounded-xl p-2 text-left transition-colors hover:bg-slate-900/70 focus-visible:outline-2 focus-visible:outline-yellow-400"
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold tabular-nums ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : step.critical
                            ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                            : 'bg-slate-800 text-yellow-400 border border-slate-700'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        step.number
                      )}
                    </span>

                    <div className="flex-1">
                      <p
                        className={`text-base font-semibold sm:text-lg ${
                          isDone ? 'text-slate-400 line-through' : 'text-white'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Official Emergency Helplines */}
          <div className="mt-8 grid gap-4 border-t border-slate-800 pt-6 sm:grid-cols-2">
            <div className="rounded-xl border border-red-500/30 bg-red-950/25 p-4">
              <p className="text-xs font-semibold tracking-wide text-red-300">
                Financial Fraud Already Occurred
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                Call 1930
              </p>
              <p className="mt-1 text-sm text-slate-300">
                National Cybercrime Helpline (India). Also report at{' '}
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-yellow-400 underline underline-offset-4 hover:text-yellow-300"
                >
                  cybercrime.gov.in
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-4">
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

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              Safe to check what they sent? Paste their exact words for a calm
              AI breakdown.
            </p>
            <button
              type="button"
              onClick={onGoToAnalyser}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-yellow-300 whitespace-nowrap"
            >
              ANALYSE WHAT THE CALLER SAID
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" />
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Need immediate guidance?
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                Tap{' '}
                <strong className="text-white">
                  I AM ON A SUSPICIOUS CALL
                </strong>{' '}
                above to open the 7-step emergency action checklist right now,
                or tap{' '}
                <strong className="text-white">
                  ANALYSE WHAT THE CALLER SAID
                </strong>{' '}
                to paste a message or call transcript.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
