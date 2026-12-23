import { CheckIcon } from '../art/icons.jsx';
import './StepTracker.css';

const STEPS = ['Fridge', 'Pot', 'Dish'];

export default function StepTracker({ current }) {
  const currentIndex = STEPS.indexOf(current);
  return (
    <ol className="step-tracker" aria-label="Progress">
      {STEPS.map((step, i) => (
        <li key={step} aria-current={i === currentIndex ? 'step' : undefined}>
          {i < currentIndex && <CheckIcon size={18} width={3.4} />}
          {step}
        </li>
      ))}
    </ol>
  );
}
