import {useEffect, useState} from 'react';
import GradientASCII from './GradientASCII';

export type BackgroundIntensity = 'prominent' | 'subtle' | 'off';

interface BackgroundCanvasProps {
  intensity: BackgroundIntensity;
}

function detectWebGL2Support(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function BackgroundCanvas({intensity}: BackgroundCanvasProps) {
  const [hasWebGL2, setHasWebGL2] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    setHasWebGL2(detectWebGL2Support());

    const checkMobile = () => {
      const narrow = window.innerWidth < 768;
      const coarse =
        window.matchMedia?.('(pointer: coarse)').matches ?? false;
      setIsMobile(narrow || coarse);
    };

    const motionQuery = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    );
    const updateMotion = () => {
      setReducedMotion(motionQuery?.matches ?? false);
    };

    checkMobile();
    updateMotion();

    window.addEventListener('resize', checkMobile, {passive: true});
    motionQuery?.addEventListener?.('change', updateMotion);

    return () => {
      window.removeEventListener('resize', checkMobile);
      motionQuery?.removeEventListener?.('change', updateMotion);
    };
  }, []);

  const layerOpacity =
    intensity === 'off'
      ? 'opacity-0'
      : intensity === 'prominent'
        ? 'opacity-95'
        : 'opacity-45';

  const scrimClass =
    intensity === 'off'
      ? 'bg-[#080E1A]'
      : intensity === 'prominent'
        ? 'bg-[#080E1A]/45'
        : 'bg-[#080E1A]/75';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080E1A] select-none"
    >
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${layerOpacity}`}
      >
        {hasWebGL2 ? (
          <GradientASCII
            colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
            shape="horizon"
            characters=" =+xX0S8#@"
            cellSize={18}
            density={0.8}
            dpr={isMobile ? 1 : undefined}
            speed={reducedMotion || intensity === 'off' ? 0 : isMobile ? 0.65 : 1}
            mouseInteraction={!reducedMotion && !isMobile && intensity !== 'off'}
            clickEffect={
              !reducedMotion && intensity === 'prominent' ? 'wave' : 'none'
            }
            className="h-full w-full"
            style={undefined}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(120% 70% at 50% 85%, rgba(56, 189, 248, 0.24) 0%, rgba(30, 63, 216, 0.22) 38%, rgba(8, 14, 26, 0.98) 78%)',
            }}
          />
        )}
      </div>

      {/* Dark navy readability overlay */}
      <div
        className={`absolute inset-0 transition-colors duration-300 ${scrimClass}`}
      />
    </div>
  );
}
