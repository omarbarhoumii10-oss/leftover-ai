import { Sparkle } from './effects.jsx';
import { Stroke, Svg } from './Svg.jsx';

const SCALLOPS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  return [(60 + Math.cos(angle) * 46).toFixed(1), (60 + Math.sin(angle) * 46).toFixed(1)];
});

function Weight({ children }) {
  return (
    <>
      <circle cx="60" cy="38" r="9" fill="none" stroke="#3A2230" strokeWidth="6" />
      <path d="M41 46 H79 Q83 46 84 50 L90 80 Q91 87 84 87 H36 Q29 87 30 80 L36 50 Q37 46 41 46Z" fill="#3A2230" />
      {children}
    </>
  );
}

// One drawing per badge of lib/impact.js, on a coloured medal. Digits are strokes: no font needed.
const DRAWINGS = {
  'first-dish': {
    color: '#FF9B3D',
    art: (
      <>
        <circle cx="60" cy="60" r="33" fill="#FFFDF7" />
        <circle cx="60" cy="60" r="25" fill="#F6E3C0" />
        <path d="M44 58 C44 46 56 44 63 46 C75 44 80 56 75 65 C72 76 57 77 50 72 C43 70 43 64 44 58Z" fill="#FFFFFF" />
        <circle cx="60" cy="60" r="9" fill="#FFC53A" />
        <circle cx="57" cy="57" r="2.6" fill="#FFE79A" />
      </>
    ),
  },
  'last-minute': {
    color: '#E8482F',
    art: (
      <>
        <rect x="55" y="22" width="10" height="12" rx="4" fill="#3A2230" />
        <Stroke d="M83 36l5 5" color="#3A2230" width={7} />
        <circle cx="60" cy="63" r="30" fill="#3A2230" />
        <circle cx="60" cy="63" r="23" fill="#FFF8EC" />
        <path d="M60 63 V44 A19 19 0 0 0 43.5 53.5Z" fill="#FFCF5C" />
        <Stroke d="M60 47 V63 L70 69" color="#3A2230" width={5} />
      </>
    ),
  },
  'one-kilo': {
    color: '#BFE08A',
    art: (
      <Weight>
        <Stroke d="M54 60 L61 55 V78" color="#FFF8EC" width={6} />
      </Weight>
    ),
  },
  'five-kilos': {
    color: '#FFCF5C',
    art: (
      <Weight>
        <Stroke d="M67 55 H55 L54 65 C62 61 69 65 68 71 C67 79 57 80 53 75" color="#FFF8EC" width={6} />
        <Sparkle x={88} y={36} size={11} />
        <Sparkle x={32} y={42} size={7} />
      </Weight>
    ),
  },
  'zero-shopping': {
    color: '#6DB8AC',
    art: (
      <>
        <Stroke d="M48 50 V44 A12 12 0 0 1 72 44 V50" color="#3A2230" width={6} />
        <path d="M37 48 H83 L87 84 Q88 90 82 90 H38 Q32 90 33 84Z" fill="#FFF8EC" />
        <Stroke d="M48 69 L57 78 L73 60" color="#27803F" width={7} />
      </>
    ),
  },
  'clean-week': {
    color: '#B9548A',
    art: (
      <>
        <rect x="31" y="34" width="58" height="54" rx="10" fill="#FFF8EC" />
        <path d="M31 50 V44 Q31 34 41 34 H79 Q89 34 89 44 V50Z" fill="#3A2230" />
        <Stroke d="M45 28 V39 M75 28 V39" color="#FFCF5C" width={6} />
        <Stroke d="M51 60 H69 L58 80" color="#27803F" width={7} />
      </>
    ),
  },
};

export default function BadgeArt({ id, size = 112 }) {
  const { color, art } = DRAWINGS[id];
  return (
    <Svg viewBox="0 0 120 120" width={size} height={size}>
      <g fill={color}>
        {SCALLOPS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="12.5" />
        ))}
        <circle cx="60" cy="60" r="49" />
      </g>
      {art}
    </Svg>
  );
}
