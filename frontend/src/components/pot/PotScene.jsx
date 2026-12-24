import { motion } from 'framer-motion';
import { Sparkle, Steam } from '../../art/effects.jsx';
import { fillPot, PotArt } from '../../art/Pot.jsx';
import { Svg } from '../../art/Svg.jsx';

const SHAKE = { rotate: [0, -3, 3, -3, 3, 0], y: [0, -8, 0, -8, 0, 0] };

// The mascot on its hob. `hungry` when food is held over it, `cooking` after "Cook it!".
export default function PotScene({ ref, ingredients, hungry, cooking }) {
  const happy = hungry || cooking;
  return (
    <div className="pot-scene">
      {/* The drop zone is a plain box, so the wobble of the pot does not move it. */}
      <div ref={ref} className="pot-scene-zone" />
      <Svg viewBox="0 0 700 640" title={`The cooking pot, with ${ingredients.length} ingredients inside`}>
        <ellipse cx="350" cy="588" rx="270" ry="34" fill="#4A2F3D" />
        <ellipse cx="350" cy="580" rx="270" ry="34" fill="#6E5560" />
        <ellipse cx="350" cy="578" rx="214" ry="22" fill="#FF7A3D" />
        <motion.g
          style={{ transformOrigin: '350px 570px', transformBox: 'view-box' }}
          animate={cooking ? SHAKE : { rotate: 0, y: 0, scale: hungry ? 1.05 : 1 }}
          transition={cooking ? { duration: 0.6, repeat: Infinity } : { type: 'spring', stiffness: 400, damping: 15 }}
        >
          <g transform="translate(56 158)">
            <Steam x={170} y={16} height={120} />
            <Steam x={260} y={-6} height={120} delay={0.6} />
            <Steam x={345} y={16} height={120} delay={1.1} />
            <PotArt placed={fillPot(ingredients)} mood={happy ? 'delighted' : 'smile'} animated />
          </g>
        </motion.g>
        <Sparkle x={480} y={120} size={20} />
        <Sparkle x={640} y={170} size={15} />
        <Sparkle x={120} y={190} size={17} />
        <Sparkle x={500} y={190} size={10} color="#E8482F" />
      </Svg>
    </div>
  );
}
