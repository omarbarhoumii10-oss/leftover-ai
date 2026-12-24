import Logo from './Logo.jsx';
import StepTracker from './StepTracker.jsx';
import './GameScreen.css';

// Frame shared by the Fridge, Pot and Dish screens.
export default function GameScreen({ screen, step, children }) {
  return (
    <div className={`game-screen game-${screen}`}>
      <header className="game-header">
        <Logo onDark={screen === 'dish'} />
        <StepTracker current={step} />
      </header>
      <main>{children}</main>
    </div>
  );
}
