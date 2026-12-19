import SproutTerminal from '../SproutTerminal';
import GradientDescent from './GradientDescent';
import KoiSwim from './KoiSwim';

function SproutEntry() {
  return (
    <div className="not-prose my-8">
      <SproutTerminal greet="sprout --entry" />
    </div>
  );
}

export const DEMOS = { 'koi-swim': KoiSwim, 'gradient-descent': GradientDescent, 'sprout-entry': SproutEntry };
