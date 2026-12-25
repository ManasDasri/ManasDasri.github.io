import SproutTerminal from '../SproutTerminal';
import GradientDescent from './GradientDescent';

function SproutEntry() {
  return (
    <div className="not-prose my-8">
      <SproutTerminal greet="sprout --entry" />
    </div>
  );
}

export const DEMOS = { 'gradient-descent': GradientDescent, 'sprout-entry': SproutEntry };
