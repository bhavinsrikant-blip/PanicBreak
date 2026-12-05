import {
  AlertCircle,
  Loader2,
  Lock,
  RefreshCw,
  SearchCheck,
  ShieldAlert,
  Trash2,
  WifiOff,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  CLAIMED_IDENTITIES,
  INTERACTION_TYPES,
  MAX_TRANSCRIPT_LENGTH,
  type ClaimedIdentity,
  type InteractionType,
  type ScamAnalysisResult,
} from '../types/analysis';
import {SAMPLE_SCENARIOS} from '../data/scamData';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

interface ConversationAnalyserProps {
  transcript: string;
  interactionType: InteractionType;
  claimedIdentity: ClaimedIdentity;
  onChangeTranscript: (value: string) => void;
  onChangeInteractionType: (value: InteractionType) => void;
  onChangeClaimedIdentity: (value: ClaimedIdentity) => void;
  onAnalysisSuccess: (result: ScamAnalysisResult) => void;
  onOpenEmergency: () => void;
  onOpenScamDrills: () => void;
  autoFocusTrigger?: number;
}

export function ConversationAnalyser({
  transcript,
  interactionType,
  claimedIdentity,
  onChangeTranscript,
  onChangeInteractionType,
  onChangeClaimedIdentity,
  onAnalysisSuccess,
  onOpenEmergency,
  onOpenScamDrills,
  autoFocusTrigger,
}: ConversationAnalyserProps) {
  const isOnline = useOnlineStatus();
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (validationError && transcript.trim().length > 0) {
      setValidationError(null);
    }
  }, [transcript, validationError]);

  const charCount = transcript.length;
  const isOverLimit = charCount > MAX_TRANSCRIPT_LENGTH;

  const runAnalysis = async () => {
    setApiError(null);

    const trimmed = transcript.trim();
    if (!trimmed) {
      setValidationError(
        'Please paste or enter the suspicious message or call transcript before analysing.'
      );
      return;
    }

    if (trimmed.length > MAX_TRANSCRIPT_LENGTH) {
      setValidationError(
        `Please shorten the text to ${MAX_TRANSCRIPT_LENGTH.toLocaleString()} characters or fewer.`
      );
      return;
    }

    if (!isOnline) {
      setApiError(
        'You appear to be offline. Gemini AI analysis requires an active internet connection, but Emergency Help guidance is available offline right now.'
      );
      return;
    }

    setValidationError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          transcript: trimmed,
          interactionType,
          claimedIdentity,
        }),
      });

      let data: unknown = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        const message =
          data &&
          typeof data === 'object' &&
          'error' in data &&
          typeof (data as {error: unknown}).error === 'string'
            ? (data as {error: string}).error
            : 'The analysis request could not be completed. Please try again.';
        setApiError(message);
        return;
      }

      if (!data || typeof data !== 'object' || !('riskLevel' in data)) {
        setApiError(
          'Received an unexpected response from the server. Please retry.'
        );
        return;
      }

      onAnalysisSuccess(data as ScamAnalysisResult);
    } catch {
      setApiError(
        'Could not reach the analysis service. Please check your connection and retry, or open Emergency Help immediately.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runAnalysis();
  };

  const loadQuickSample = (id: string) => {
    const found = SAMPLE_SCENARIOS.find((s) => s.id === id);
    if (!found) return;
    onChangeTranscript(found.transcript);
    onChangeInteractionType(found.interactionType);
    onChangeClaimedIdentity(found.claimedIdentity);
    setValidationError(null);
    setApiError(null);
  };

  return (
    <section aria-labelledby="analyser-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 backdrop-blur-md p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-end">
          <div>
            <h2
              id="analyser-heading"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]"
            >
              AI Conversation Analyser
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              Paste what the caller or sender wrote or said. PanicBreak checks
              for social-engineering tactics, secrecy pressure, credential
              theft, and payment traps—then gives you clear verification steps.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenScamDrills}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-yellow-400 transition-colors hover:border-yellow-400/50 hover:bg-slate-800 whitespace-nowrap"
          >
            Browse All Sample Scenarios
          </button>
        </div>

        {/* Privacy guardrail notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-4 text-sm text-slate-300">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-white">
              Privacy protection:
            </strong>{' '}
            Never paste OTPs, passwords, bank account numbers, card details, UPI
            PINs, or full Aadhaar numbers. Transcripts are analysed live and not
            stored by default.
          </p>
        </div>

        {/* Quick sample loader bar for rapid testing */}
        <div className="mt-5">
          <p className="text-xs font-medium text-slate-400">
            Test with a realistic scenario (runs real Gemini analysis):
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SAMPLE_SCENARIOS.slice(0, 4).map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => loadQuickSample(sample.id)}
                className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-yellow-400/50 hover:text-yellow-300"
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="interaction-type"
                className="block text-sm font-medium text-slate-200"
              >
                Interaction Type
              </label>
              <select
                id="interaction-type"
                value={interactionType}
                onChange={(e) =>
                  onChangeInteractionType(e.target.value as InteractionType)
                }
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#080E1A] px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
              >
                {INTERACTION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="claimed-identity"
                className="block text-sm font-medium text-slate-200"
              >
                Claimed Identity (Optional)
              </label>
              <select
                id="claimed-identity"
                value={claimedIdentity}
                onChange={(e) =>
                  onChangeClaimedIdentity(e.target.value as ClaimedIdentity)
                }
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#080E1A] px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
              >
                {CLAIMED_IDENTITIES.map((identity) => (
                  <option key={identity} value={identity}>
                    {identity}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="conversation-transcript"
                className="block text-sm font-medium text-slate-200"
              >
                Suspicious Conversation or Call Transcript
              </label>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isOverLimit ? 'text-red-400 font-semibold' : 'text-slate-400'
                }`}
              >
                {charCount.toLocaleString()} /{' '}
                {MAX_TRANSCRIPT_LENGTH.toLocaleString()}
              </span>
            </div>

            <textarea
              key={autoFocusTrigger}
              id="conversation-transcript"
              rows={7}
              value={transcript}
              onChange={(e) => onChangeTranscript(e.target.value)}
              placeholder="Paste the SMS, WhatsApp chat, email, or notes on what the caller is saying (for example: 'He says he is from CBI and I must stay on video call and pay ₹50,000...')"
              aria-invalid={Boolean(validationError) || isOverLimit}
              className="mt-1.5 block w-full rounded-xl border border-slate-700 bg-[#080E1A] p-4 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
            />
          </div>

          {/* Empty / Length Validation Message */}
          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-950/40 p-3.5 text-sm text-amber-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Offline Notice inside Analyser */}
          {!isOnline && (
            <div className="flex flex-col gap-3 rounded-xl border border-amber-500/40 bg-amber-950/40 p-4 text-sm text-amber-200 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  Internet connection unavailable. Gemini analysis needs an
                  active connection.
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenEmergency}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-500 whitespace-nowrap"
              >
                Open Offline Emergency Steps
              </button>
            </div>
          )}

          {/* API Failure / Configuration Error with Retry */}
          {apiError && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-950/35 p-4 text-sm text-red-200"
            >
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                <div className="flex-1 space-y-3">
                  <p className="leading-relaxed">{apiError}</p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => void runAnalysis()}
                      disabled={isLoading}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-500 disabled:opacity-60"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Retry Analysis
                    </button>
                    <button
                      type="button"
                      onClick={onOpenEmergency}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-red-400/40 bg-transparent px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-950/60"
                    >
                      Go to Emergency Steps
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Analysing Conversation...</span>
                  </>
                ) : (
                  <>
                    <SearchCheck className="h-4 w-4" />
                    <span>ANALYSE</span>
                  </>
                )}
              </button>

              {transcript.length > 0 && !isLoading && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeTranscript('');
                    setValidationError(null);
                    setApiError(null);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white whitespace-nowrap"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear
                </button>
              )}
            </div>

            <p className="text-xs text-slate-400">
              Guidance only—not guaranteed fraud detection or legal advice.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
