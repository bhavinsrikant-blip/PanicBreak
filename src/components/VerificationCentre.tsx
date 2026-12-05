import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ExternalLink,
  PhoneForwarded,
  ShieldCheck,
  UserCheck,
  VideoOff,
} from 'lucide-react';
import {
  OFFICIAL_REPORTING_LINKS,
  VERIFICATION_GUIDES,
} from '../data/scamData';
import SpotlightCard from './SpotlightCard';

const SPOTLIGHT_GUIDE_STYLE = {
  '--spotlight-card-surface': 'rgba(15, 23, 42, 0.85)',
  '--spotlight-card-border': 'rgba(56, 189, 248, 0.22)',
} as React.CSSProperties;

interface VerificationCentreProps {
  onGoToAnalyser: () => void;
  onGoToEmergency: () => void;
}

export function VerificationCentre({
  onGoToAnalyser,
  onGoToEmergency,
}: VerificationCentreProps) {
  return (
    <section
      aria-labelledby="verification-heading"
      className="mx-auto max-w-5xl space-y-8"
    >
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
          <ShieldCheck className="h-5 w-5" />
          <span>Trusted Verification Centre</span>
        </div>
        <h1
          id="verification-heading"
          className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]"
        >
          Pause and verify outside the conversation
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          Scammers rely on keeping you inside their channel. The safest rule in
          any urgent call or message is to hang up and check independently using
          a contact method you already trusted before today.
        </p>
      </div>

      {/* Why Caller ID, Video, and Callbacks Can Mislead */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6">
          <div className="flex items-center gap-3">
            <PhoneForwarded className="h-5 w-5 text-yellow-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Why Trusted Callbacks Matter
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Never use a phone number, WhatsApp handle, or website link provided
            inside a suspicious message. Close the message, open your own saved
            contacts or look at the physical back of your bank card, and start a
            fresh call yourself.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6">
          <div className="flex items-center gap-3">
            <VideoOff className="h-5 w-5 text-amber-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Never Rely on Caller ID or Video Alone
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Caller ID names and numbers can be spoofed, WhatsApp profile photos
            can be copied, and video callers can stage police-station backdrops
            or use cloned voice clips. Independent confirmation is the only
            reliable check.
          </p>
        </div>
      </div>

      {/* Category Guides */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
          How to Verify by Claimed Identity
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {VERIFICATION_GUIDES.map((guide) => (
            <SpotlightCard
              key={guide.id}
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
              style={SPOTLIGHT_GUIDE_STYLE}
              className="flex flex-col justify-between backdrop-blur-md !p-6 !rounded-2xl"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-yellow-400">
                      {guide.id === 'recruiter-job'
                        ? `JobShield · ${guide.subtitle}`
                        : guide.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {guide.title}
                    </h3>
                  </div>
                  {guide.id === 'police-government' ||
                  guide.id === 'bank-kyc' ? (
                    <Building2 className="h-5 w-5 shrink-0 text-slate-400" />
                  ) : (
                    <UserCheck className="h-5 w-5 shrink-0 text-slate-400" />
                  )}
                </div>

                <p className="mt-3 rounded-xl border border-slate-800 bg-[#0B1120] p-3.5 text-sm leading-relaxed text-slate-200">
                  {guide.realityCheck}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {guide.steps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-start gap-2.5 border-t border-slate-800 pt-4 text-xs leading-relaxed text-red-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{guide.neverDo}</span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Official Government Reporting Links */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-white">
          Official Reporting & Emergency Channels
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Use only official government channels when reporting cyber fraud or
          seeking urgent help.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {OFFICIAL_REPORTING_LINKS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1120] p-4"
            >
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-yellow-400 underline underline-offset-4 hover:text-yellow-300"
                >
                  Open cybercrime.gov.in
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-6">
          <button
            type="button"
            onClick={onGoToAnalyser}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-yellow-300 whitespace-nowrap"
          >
            Check a Suspicious Message
          </button>
          <button
            type="button"
            onClick={onGoToEmergency}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-red-500/40 bg-red-950/30 px-5 py-2.5 text-sm font-semibold text-red-200 hover:bg-red-950/60 whitespace-nowrap"
          >
            Open Emergency Help
          </button>
        </div>
      </div>
    </section>
  );
}
