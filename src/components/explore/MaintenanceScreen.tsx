/**
 * The Maintenance tab: a "currently under maintenance" screen in the Chronodex look, with a pixel duck in a hard
 * hat hammering a nail into a crate. Reached from the wrench-hat chip in the map's top bar (route `/maintenance`).
 *
 * Added at the human's request, 1 Dec 2026. Purely visual: it does not touch the API or switch anything off.
 * The duck is drawn from the character grid below (one letter = one art pixel) so it stays crisp at any size and
 * uses the palette tokens from globals.css. Every class and keyframe is prefixed `mt-` (styles live in a <style>
 * tag for the same reason as DuckTutorial.tsx: this repo's CSS rule breaks CSS modules).
 */
import Link from 'next/link';

/** Letter to colour. `.` is empty. */
const COLOURS: Record<string, string> = {
  k: 'var(--ink)',
  g: 'var(--gold)',
  d: 'var(--gold-dark)',
  h: 'var(--verdigris)',
  p: 'var(--paper)',
  s: 'var(--paper-shade)',
  b: 'var(--brick)',
  n: 'var(--rarity-common)',
};

/** The duck, facing right, 24 art pixels wide. Row 0 is the top. */
const DUCK: string[] = [
  '........................',
  '.............kkkkkk.....',
  '............kggggggk....',
  '............kgggdggk....',
  '...........kddddddddk...',
  '............khhhhhhk....',
  '............khhhhkhk....',
  '............khhhhhhggggk',
  '............khhhhhhdddk.',
  '...k.kpppppppppppbbbk...',
  '..kppkpsssssspppppbbbk..',
  '..kppkssssssssppppbbk...',
  '...kkkssssssssppppppk...',
  '....kkppppppppppppkk....',
  '.....kkkkkkkkkkkkkk.....',
  '.........g.....g........',
  '.........g.....g........',
  '.........g.....g........',
  '.........g.....g........',
  '........ggg...ggg.......',
  '........................',
];

/** The crate the duck is working on (x offset 20, y offset 15 in the art grid). The `n` is the nail. */
const CRATE: string[] = ['..n...', 'kkkkkk', 'kddddk', 'kkkkkk', 'kddddk', 'kkkkkk'];
const CRATE_X = 20;
const CRATE_Y = 15;

/** Art grid size. */
const W = 26;
const H = 23;

/**
 * Turn a character grid into SVG rects, merging each run of one colour in a row into a single rect.
 *
 * @param rows - The grid.
 * @param ox - X offset in art pixels.
 * @param oy - Y offset in art pixels.
 * @returns One <rect> per run.
 */
function pixels(rows: string[], ox = 0, oy = 0) {
  const out: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      let end = x;
      while (end + 1 < row.length && row[end + 1] === c) end++;
      const fill = COLOURS[c];
      if (fill) out.push(<rect key={`${y}-${x}`} x={ox + x} y={oy + y} width={end - x + 1} height={1} fill={fill} />);
      x = end + 1;
    }
  });
  return out;
}

/**
 * The maintenance screen.
 *
 * @returns The full-viewport page.
 */
export default function MaintenanceScreen() {
  return (
    <main className="mt-root">
      <style>{MAINTENANCE_CSS}</style>

      <div className="mt-card" role="status" aria-live="polite">
        <div className="mt-tape" aria-hidden="true" />

        <svg
          className="mt-scene"
          viewBox={`0 0 ${W} ${H}`}
          shapeRendering="crispEdges"
          role="img"
          aria-label="A duck in a hard hat hammering a nail into a crate"
        >
          <rect x="0" y="21" width={W} height="1" fill="var(--ink)" />
          <rect x="0" y="22" width={W} height="1" fill="var(--ground)" />
          <g>{pixels(CRATE, CRATE_X, CRATE_Y)}</g>

          {/* Duck: bobs a little on each hit. */}
          <g className="mt-duck">{pixels(DUCK)}</g>

          {/* Hammer: handle and head, drawn pointing right from the shoulder at (16, 12), swung about that point. */}
          <g className="mt-hammer">
            <rect x="16" y="10" width="6" height="1" fill="var(--ink)" />
            <rect x="16" y="11" width="6" height="1" fill="var(--gold-dark)" />
            <rect x="16" y="12" width="6" height="1" fill="var(--ink)" />
            <rect x="21" y="9" width="3" height="6" fill="var(--ink)" />
            <rect x="22" y="10" width="1" height="4" fill="var(--rarity-common)" />
          </g>

          {/* Sparks at the nail, in step with the hit. */}
          <g className="mt-sparks">
            <rect className="mt-spark mt-s1" x="20" y="14" width="1" height="1" fill="var(--gold)" />
            <rect className="mt-spark mt-s2" x="22" y="13" width="1" height="1" fill="var(--paper)" />
            <rect className="mt-spark mt-s3" x="24" y="14" width="1" height="1" fill="var(--gold)" />
          </g>
        </svg>

        <h1 className="mt-title">UNDER MAINTENANCE</h1>
        <p className="mt-sub">
          The duck is hard at work on Chronodex<span className="mt-dots" aria-hidden="true" />
        </p>
        <p className="mt-sub mt-soft">Please check back soon.</p>

        <div className="mt-tape mt-tape-bottom" aria-hidden="true" />
      </div>

      <Link href="/" className="btn mt-back">
        ◀ Map
      </Link>
    </main>
  );
}

/** Styles. Timings: the hammer and the sparks share one 1.1 s loop so the sparks fly on the hit. */
const MAINTENANCE_CSS = `
.mt-root {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: calc(var(--safe-top) + 16px) 16px calc(var(--safe-bottom) + 16px);
  background:
    radial-gradient(2px 2px at 12% 20%, #fff 98%, transparent),
    radial-gradient(2px 2px at 78% 14%, #fff3b8 98%, transparent),
    radial-gradient(2px 2px at 90% 62%, #fff 98%, transparent),
    radial-gradient(2px 2px at 8% 78%, #dfe8ff 98%, transparent),
    radial-gradient(2px 2px at 40% 90%, #fff 98%, transparent),
    radial-gradient(2px 2px at 60% 8%, #dfe8ff 98%, transparent),
    #0e0b1c;
  font-family: var(--font-pixel);
  overflow: auto;
}

.mt-card {
  position: relative;
  width: min(100%, 420px);
  background: var(--paper);
  margin: var(--border);
  padding: 0 18px 0;
  text-align: center;
  box-shadow: var(--pixel-frame), 0 8px 0 0 rgba(0, 0, 0, 0.4);
  animation: mt-pop 320ms cubic-bezier(.2,1.5,.4,1) both;
}
@keyframes mt-pop { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }

/* Hazard tape, marching sideways. 56 px is one full stripe period at 45 degrees. */
.mt-tape {
  height: 18px;
  margin: 0 -18px;
  background: repeating-linear-gradient(-45deg, var(--gold) 0 14px, var(--ink) 14px 28px);
  background-size: 39.6px 100%;
  border-bottom: var(--border) solid var(--ink);
  animation: mt-march 1.2s linear infinite;
}
.mt-tape-bottom {
  margin-top: 20px;
  border-bottom: 0;
  border-top: var(--border) solid var(--ink);
}
@keyframes mt-march { to { background-position-x: 39.6px; } }

.mt-scene {
  display: block;
  width: calc(100% - 24px);
  max-width: 300px;
  margin: 18px auto 8px;
  padding: 6px 6px 0;
  background: linear-gradient(180deg, #8fc6e8 0 91%, var(--ground) 91% 100%);
  box-shadow: var(--pixel-frame);
  image-rendering: pixelated;
}

.mt-duck {
  transform-box: view-box;
  transform-origin: 12px 21px;
  animation: mt-bob 1.1s linear infinite;
}
@keyframes mt-bob {
  0%, 62% { transform: translate(0, 0); }
  66% { transform: translate(0, 0.5px); }
  72%, 100% { transform: translate(0, 0); }
}

.mt-hammer {
  transform-box: view-box;
  transform-origin: 16px 12px;
  animation: mt-swing 1.1s linear infinite;
}
@keyframes mt-swing {
  0% { transform: rotate(-6deg); animation-timing-function: ease-out; }
  45% { transform: rotate(-22deg); animation-timing-function: ease-in; }
  62% { transform: rotate(44deg); }
  78% { transform: rotate(34deg); animation-timing-function: ease-in-out; }
  100% { transform: rotate(-6deg); }
}

.mt-spark { opacity: 0; transform-box: view-box; animation: mt-fly 1.1s linear infinite; }
.mt-s1 { --dx: -3px; --dy: -3px; }
.mt-s2 { --dx: 0px; --dy: -4px; }
.mt-s3 { --dx: 3px; --dy: -2.5px; }
@keyframes mt-fly {
  0%, 61% { opacity: 0; transform: translate(0, 0); }
  63% { opacity: 1; transform: translate(0, 0); }
  80% { opacity: 1; transform: translate(var(--dx), var(--dy)); }
  88%, 100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) + 2px)); }
}

.mt-title {
  margin: 6px 0 0;
  font-family: var(--font-pixel);
  font-weight: 400;
  font-size: clamp(34px, 11vw, 46px);
  line-height: 1;
  letter-spacing: 0.04em;
  color: var(--ink);
  text-shadow: 3px 3px 0 var(--gold);
}
.mt-sub {
  margin: 12px 0 0;
  font-size: 24px;
  line-height: 1.05;
  color: var(--ink);
}
.mt-soft { margin-top: 4px; color: var(--ink-soft); }

/* "..." that fills in one dot at a time. */
.mt-dots::after {
  content: '';
  animation: mt-dots 1.2s steps(1) infinite;
}
@keyframes mt-dots {
  0% { content: ''; }
  25% { content: '.'; }
  50% { content: '..'; }
  75% { content: '...'; }
}

.mt-back { pointer-events: auto; }

@media (prefers-reduced-motion: reduce) {
  .mt-card, .mt-tape, .mt-duck, .mt-spark, .mt-dots::after { animation: none; }
  .mt-hammer { animation: none; transform: rotate(-6deg); }
  .mt-dots::after { content: '...'; }
}
`;
