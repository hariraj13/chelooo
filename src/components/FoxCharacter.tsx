import { useEffect, useState } from 'react';

type Mood = 'happy' | 'love' | 'blush' | 'sleepy' | 'surprised';

interface FoxProps {
  mood?: Mood;
  size?: number;
  className?: string;
  /** unique id prefix so multiple foxes can live on one page */
  idPrefix?: string;
  /** inline style for animation wrappers */
  style?: React.CSSProperties;
}

/**
 * The boy fox — one consistent design used across every scene.
 * Orange fur, white cheeks & chest, tiny heart accessory.
 */
export function BoyFox({ mood = 'happy', size = 180, className = '', idPrefix = 'boy', style }: FoxProps) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timeout = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 160);
        schedule();
      }, 2200 + Math.random() * 2600);
    };
    schedule();
    return () => clearTimeout(timeout);
  }, []);

  const eyeY = mood === 'sleepy' ? 66 : 64;
  const eyeClosed = blink || mood === 'sleepy';

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      style={style}
      role="img"
      aria-label="Boy fox"
    >
      <defs>
        <linearGradient id={`${idPrefix}-fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB36B" />
          <stop offset="100%" stopColor="#F49054" />
        </linearGradient>
      </defs>

      {/* tail */}
      <g className="fox-tail" style={{ transformOrigin: '150px 150px' }}>
        <path
          d="M150 150 Q185 148 180 115 Q176 92 155 92 Q168 108 160 122 Q152 136 138 140 Z"
          fill={`url(#${idPrefix}-fur)`}
        />
        <path d="M158 96 Q176 96 179 116 Q172 108 162 108 Q160 100 158 96 Z" fill="#FFF9F5" />
      </g>

      {/* ears */}
      <path d="M45 55 L38 14 L78 36 Z" fill="url(#boy-fur)" />
      <path d="M50 48 L46 26 L68 39 Z" fill="#75444E" />
      <path d="M155 55 L162 14 L122 36 Z" fill="url(#boy-fur)" />
      <path d="M150 48 L154 26 L132 39 Z" fill="#75444E" />

      {/* head */}
      <ellipse cx="100" cy="75" rx="58" ry="50" fill="url(#boy-fur)" />

      {/* cheeks / muzzle white fur */}
      <path d="M52 82 Q60 118 100 118 Q140 118 148 82 Q138 96 100 96 Q62 96 52 82 Z" fill="#FFF9F5" />
      <ellipse cx="100" cy="100" rx="26" ry="17" fill="#FFF9F5" />

      {/* eyes */}
      {eyeClosed ? (
        <>
          <path d="M76 66 Q84 72 92 66" stroke="#5C3A44" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M108 66 Q116 72 124 66" stroke="#5C3A44" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="84" cy={eyeY} rx="7" ry="9" fill="#5C3A44" />
          <ellipse cx="116" cy={eyeY} rx="7" ry="9" fill="#5C3A44" />
          <circle cx="86.5" cy={eyeY - 3} r="2.4" fill="#fff" />
          <circle cx="118.5" cy={eyeY - 3} r="2.4" fill="#fff" />
          {mood === 'love' && (
            <>
              <path d="M84 58 l3 3 3-3 -3 5z" fill="#EC6D9B" opacity="0.9" />
              <path d="M116 58 l3 3 3-3 -3 5z" fill="#EC6D9B" opacity="0.9" />
            </>
          )}
          {mood === 'surprised' && (
            <>
              <ellipse cx="84" cy={eyeY} rx="8" ry="10" fill="#5C3A44" />
              <ellipse cx="116" cy={eyeY} rx="8" ry="10" fill="#5C3A44" />
            </>
          )}
        </>
      )}

      {/* blush */}
      <ellipse cx="68" cy="82" rx="8" ry="4.5" fill="#FCA9C4" opacity={mood === 'blush' ? 0.95 : 0.55} />
      <ellipse cx="132" cy="82" rx="8" ry="4.5" fill="#FCA9C4" opacity={mood === 'blush' ? 0.95 : 0.55} />

      {/* nose + mouth */}
      <ellipse cx="100" cy="92" rx="5" ry="3.6" fill="#5C3A44" />
      {mood === 'surprised' ? (
        <ellipse cx="100" cy="103" rx="4.5" ry="5.5" fill="#5C3A44" opacity="0.85" />
      ) : (
        <path d="M92 100 Q100 107 108 100" stroke="#5C3A44" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}

      {/* body */}
      <ellipse cx="100" cy="152" rx="40" ry="32" fill="url(#boy-fur)" />
      <ellipse cx="100" cy="156" rx="24" ry="21" fill="#FFF9F5" />

      {/* tiny heart accessory */}
      <path
        d="M100 140 c-2.5 -4 -9 -3.4 -9 1.6 c0 3.8 5.5 7.2 9 9.4 c3.5 -2.2 9 -5.6 9 -9.4 c0 -5 -6.5 -5.6 -9 -1.6z"
        fill="#EC6D9B"
      />
    </svg>
  );
}

/**
 * The girl fox — same proportions & palette, plus a pink bow and stronger blush.
 */
export function GirlFox({ mood = 'happy', size = 180, className = '', idPrefix = 'girl', style }: FoxProps) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timeout = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 160);
        schedule();
      }, 2600 + Math.random() * 2600);
    };
    schedule();
    return () => clearTimeout(timeout);
  }, []);

  const eyeY = mood === 'sleepy' ? 66 : 64;
  const eyeClosed = blink || mood === 'sleepy';

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      style={style}
      role="img"
      aria-label="Girl fox"
    >
      <defs>
        <linearGradient id={`${idPrefix}-fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC38A" />
          <stop offset="100%" stopColor="#F79E62" />
        </linearGradient>
      </defs>

      {/* tail */}
      <g className="fox-tail" style={{ transformOrigin: '50px 150px' }}>
        <path
          d="M50 150 Q15 148 20 115 Q24 92 45 92 Q32 108 40 122 Q48 136 62 140 Z"
          fill={`url(#${idPrefix}-fur)`}
        />
        <path d="M42 96 Q24 96 21 116 Q28 108 38 108 Q40 100 42 96 Z" fill="#FFF9F5" />
      </g>

      {/* ears */}
      <path d="M45 55 L38 14 L78 36 Z" fill={`url(#${idPrefix}-fur)`} />
      <path d="M50 48 L46 26 L68 39 Z" fill="#8A5060" />
      <path d="M155 55 L162 14 L122 36 Z" fill={`url(#${idPrefix}-fur)`} />
      <path d="M150 48 L154 26 L132 39 Z" fill="#8A5060" />

      {/* head */}
      <ellipse cx="100" cy="75" rx="58" ry="50" fill={`url(#${idPrefix}-fur)`} />

      {/* cheeks / muzzle */}
      <path d="M52 82 Q60 118 100 118 Q140 118 148 82 Q138 96 100 96 Q62 96 52 82 Z" fill="#FFF9F5" />
      <ellipse cx="100" cy="100" rx="26" ry="17" fill="#FFF9F5" />

      {/* pink bow on her head */}
      <g transform="translate(134 26)">
        <path d="M0 8 Q-16 -6 -18 8 Q-16 22 0 10 Z" fill="#F48FB1" />
        <path d="M6 8 Q22 -6 24 8 Q22 22 6 10 Z" fill="#F48FB1" />
        <circle cx="3" cy="9" r="5.5" fill="#EC6D9B" />
        <circle cx="2" cy="7.5" r="1.8" fill="#FFD3E2" />
      </g>

      {/* eyes — big & sparkling */}
      {eyeClosed ? (
        <>
          <path d="M76 66 Q84 72 92 66" stroke="#5C3A44" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M108 66 Q116 72 124 66" stroke="#5C3A44" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="84" cy={eyeY} rx="8" ry="10" fill="#5C3A44" />
          <ellipse cx="116" cy={eyeY} rx="8" ry="10" fill="#5C3A44" />
          <circle cx="86.5" cy={eyeY - 3.5} r="2.8" fill="#fff" />
          <circle cx="118.5" cy={eyeY - 3.5} r="2.8" fill="#fff" />
          <circle cx="81.5" cy={eyeY + 4} r="1.6" fill="#fff" opacity="0.85" />
          <circle cx="113.5" cy={eyeY + 4} r="1.6" fill="#fff" opacity="0.85" />
        </>
      )}

      {/* cute blush — always strong */}
      <ellipse cx="66" cy="84" rx="10" ry="5.5" fill="#FCA9C4" opacity="0.95" />
      <ellipse cx="134" cy="84" rx="10" ry="5.5" fill="#FCA9C4" opacity="0.95" />
      {mood === 'blush' && (
        <>
          <ellipse cx="64" cy="84" rx="12" ry="7" fill="#F48FB1" opacity="0.55" />
          <ellipse cx="136" cy="84" rx="12" ry="7" fill="#F48FB1" opacity="0.55" />
        </>
      )}

      {/* nose + mouth */}
      <ellipse cx="100" cy="92" rx="5" ry="3.6" fill="#5C3A44" />
      {mood === 'surprised' ? (
        <ellipse cx="100" cy="103" rx="4.5" ry="5.5" fill="#5C3A44" opacity="0.85" />
      ) : (
        <path d="M92 100 Q100 107 108 100" stroke="#5C3A44" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}

      {/* body */}
      <ellipse cx="100" cy="152" rx="40" ry="32" fill={`url(#${idPrefix}-fur)`} />
      <ellipse cx="100" cy="156" rx="24" ry="21" fill="#FFF9F5" />

      {/* tiny flower she holds in the intro (decorative) */}
      {mood === 'love' && (
        <g transform="translate(100 141)">
          <circle r="3" fill="#FFD3E2" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="0" cy="-5.5" rx="2.6" ry="4" fill="#FFC1D6" transform={`rotate(${deg})`} />
          ))}
        </g>
      )}
    </svg>
  );
}

/** Both foxes together, standard pairing used in several scenes. */
export function FoxCouple({
  mood = 'happy',
  size = 160,
  className = '',
}: {
  mood?: Mood;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-end justify-center ${className}`}>
      <BoyFox mood={mood} size={size} />
      <GirlFox mood={mood} size={size} className="-ml-4" />
    </div>
  );
}
