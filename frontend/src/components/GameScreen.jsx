import Logo from './Logo.jsx';
import StepTracker from './StepTracker.jsx';
import './GameScreen.css';

// Frame shared by the Fridge, Pot and Dish screens.
export default function GameScreen({ step, children }) {
  return (
    <div className={`game-screen game-${step.toLowerCase()}`}>
      <header className="game-header">
        <Logo onDark={step === 'Dish'} />
        <StepTracker current={step} />
      </header>
      <main>{children}</main>
    </div>
  );
}
