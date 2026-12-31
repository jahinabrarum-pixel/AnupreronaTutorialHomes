import { useEffect, useState } from 'react';
import { SafeImage } from './SafeImage';

interface CinematicIntroProps {
  logoUrl?: string;
  brandName?: string;
}

export function CinematicIntro({ logoUrl, brandName = 'Anuprerona' }: CinematicIntroProps) {
  const [visible, setVisible] = useState(() => {
    try {
      return !window.sessionStorage.getItem('anuprerona-intro-seen');
    } catch {
      return true;
    }
  });
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem('anuprerona-intro-seen', '1');
    } catch {
      // The intro still works when session storage is unavailable.
    }

    const closeTimer = window.setTimeout(() => setClosing(true), 3600);
    const removeTimer = window.setTimeout(() => setVisible(false), 4300);
    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [visible]);

  const skipIntro = () => {
    setClosing(true);
    window.setTimeout(() => setVisible(false), 650);
  };

  if (!visible) return null;

  return (
    <section
      aria-label="Anuprerona introduction"
      aria-modal="true"
      role="dialog"
      className={`anu-intro fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#F7FAFE] px-6 text-[#102A56] ${closing ? 'anu-intro--closing' : ''}`}
    >
      <style>{`
        .anu-intro { isolation: isolate; }
        .anu-intro::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: radial-gradient(ellipse at 50% 44%, rgba(66,185,245,.10), transparent 52%);
          opacity: 0;
          animation: anu-atmosphere 1.4s ease-out .15s forwards;
        }
        .anu-intro__content { display:flex; flex-direction:column; align-items:center; text-align:center; }
        .anu-intro__logo {
          opacity:0;
          transform:translateY(12px) scale(.92);
          animation:anu-logo-in .9s cubic-bezier(.2,.75,.25,1) .2s forwards;
        }
        .anu-intro__name {
          opacity:0;
          clip-path:inset(0 50% 0 50%);
          animation:anu-wordmark-in 1.15s cubic-bezier(.2,.7,.2,1) .85s forwards;
        }
        .anu-intro__line { transform:scaleX(0); transform-origin:center; animation:anu-line-in .7s ease 1.75s forwards; }
        .anu-intro__tagline { opacity:0; transform:translateY(7px); animation:anu-copy-in .7s ease 1.95s forwards; }
        .anu-intro__skip { opacity:0; animation:anu-copy-in .6s ease 2.25s forwards; }
        .anu-intro--closing { animation:anu-exit .7s cubic-bezier(.7,0,.2,1) forwards; pointer-events:none; }
        @keyframes anu-atmosphere { to { opacity:1; } }
        @keyframes anu-logo-in { to { opacity:1; transform:translateY(0) scale(1); } }
        @keyframes anu-wordmark-in { to { opacity:1; clip-path:inset(0 0 0 0); } }
        @keyframes anu-line-in { to { transform:scaleX(1); } }
        @keyframes anu-copy-in { to { opacity:1; transform:translateY(0); } }
        @keyframes anu-exit { to { opacity:0; transform:scale(1.025); visibility:hidden; } }
        @media (prefers-reduced-motion: reduce) {
          .anu-intro::before,.anu-intro__logo,.anu-intro__name,.anu-intro__line,.anu-intro__tagline,.anu-intro__skip { animation:none; opacity:1; transform:none; clip-path:none; }
          .anu-intro--closing { animation:none; opacity:0; }
        }
      `}</style>

      <div className="anu-intro__content w-full max-w-3xl">
        <div className="anu-intro__logo mb-7 h-20 w-20 overflow-hidden rounded-2xl border border-[#102A56]/10 bg-white p-1 shadow-[0_12px_36px_rgba(16,42,86,.10)] sm:mb-9 sm:h-24 sm:w-24">
          <SafeImage
            src={logoUrl || '/favicon.png'}
            alt={brandName + ' logo'}
            loading="eager"
            className="h-full w-full rounded-xl object-contain"
          />
        </div>
        <h1 className="anu-intro__name font-en text-center text-[clamp(2.25rem,9vw,6.6rem)] font-semibold leading-none tracking-[.075em] text-[#0B1D3A]">
          ANUPRERONA
        </h1>
        <div className="anu-intro__line mt-7 h-px w-24 bg-[#42B9F5] sm:mt-9 sm:w-32" />
        <p className="anu-intro__tagline mt-5 font-en text-[10px] font-medium uppercase tracking-[.2em] text-[#102A56]/65 sm:text-xs sm:tracking-[.28em]">
          Inspiring Minds, Shaping Futures.
        </p>
        <button
          type="button"
          onClick={skipIntro}
          className="anu-intro__skip mt-14 rounded-full border border-[#102A56]/15 bg-white/70 px-5 py-2.5 font-en text-[11px] font-medium tracking-[.12em] text-[#102A56]/70 shadow-sm transition-colors hover:border-[#42B9F5]/60 hover:bg-white hover:text-[#0B1D3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#42B9F5]"
        >
          SKIP INTRO <span aria-hidden="true" className="ml-2">→</span>
        </button>
      </div>
    </section>
  );
}
