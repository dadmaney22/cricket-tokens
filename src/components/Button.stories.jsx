import { Button } from './Button.jsx';

const VARIANTS = ['primary', 'emphasis', 'default', 'quiet', 'danger', 'alert'];

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Play on', variant: 'primary', size: 'regular', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: ['regular', 'small'] },
  },
  parameters: {
    docs: {
      description: {
        component: 'Filled mint for the one action a screen exists for, a tint for a lead that is not that one, bordered for everything else. Every value comes from a `--button-*` token; see **Tokens → Component tokens** for the chain behind each.',
      },
    },
  },
};

export const Playground = {};

const LABELS = { primary: 'Play on', emphasis: 'Name the XI', default: 'Back', quiet: 'Undo', danger: 'Declare', alert: 'Continue' };

const Row = ({ size = 'regular', disabled = false }) => (
  <div className="row">
    {VARIANTS.map((v) => <Button key={v} variant={v} size={size} disabled={disabled}>{LABELS[v]}</Button>)}
  </div>
);

export const Variants = {
  render: () => (
    <div className="stack">
      <Row />
      <Row size="small" />
      <Row disabled />
    </div>
  ),
};

/** Both themes at once: the same markup, inside two data-theme attributes. */
export const BothThemes = {
  name: 'Both themes',
  render: () => (
    <div className="side-by-side">
      {['dark', 'light'].map((t) => (
        <div key={t} data-theme={t} className="theme-panel">
          <p className="theme-panel__label">{t}</p>
          <Row />
        </div>
      ))}
    </div>
  ),
};
