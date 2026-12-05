import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

interface OfflineBannerProps {
  onOpenEmergency: () => void;
}

export function OfflineBanner({onOpenEmergency}: OfflineBannerProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-amber-500/40 bg-amber-950/90 px-4 py-3 text-amber-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p className="text-sm leading-snug">
            <strong className="font-semibold text-amber-300">
              You are offline.
            </strong>{' '}
            Emergency Help steps remain fully available offline. AI
            conversation analysis requires an internet connection.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenEmergency}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg border border-amber-400/50 bg-amber-500/20 px-3.5 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/30 whitespace-nowrap"
        >
          View Offline Emergency Steps
        </button>
      </div>
    </div>
  );
}
