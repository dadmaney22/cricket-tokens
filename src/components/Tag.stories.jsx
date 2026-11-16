import { Tag } from './Tag.jsx';

export default {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: { children: 'Fit', tone: 'ok' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['ok', 'warm', 'neg', 'info', 'plain'] },
    mark: { control: 'inline-radio', options: [undefined, 'dot', 'none', 'square', 'triangle', 'diamond', 'star'] },
  },
  parameters: {
    docs: {
      description: {
        component: 'Five tones, closed. The mark and the word carry the meaning together, so colour is never the only signal.',
      },
    },
  },
};

export const Playground = {};

export const Tones = {
  render: () => (
    <div className="row">
      <Tag tone="ok">Fit</Tag>
      <Tag tone="warm" mark="triangle">Doubt</Tag>
      <Tag tone="neg">Injured</Tag>
      <Tag tone="info" mark="diamond">On duty</Tag>
      <Tag>Off-spin</Tag>
    </div>
  ),
};

/** The format badges: a Tag in the format's tone, with no mark. */
export const Formats = {
  render: () => (
    <div className="row">
      <Tag tone="ok" mark="none">TEST</Tag>
      <Tag tone="info" mark="none">ODI</Tag>
      <Tag tone="warm" mark="none">T20</Tag>
    </div>
  ),
};

export const BothThemes = {
  name: 'Both themes',
  render: () => (
    <div className="side-by-side">
      {['dark', 'light'].map((t) => (
        <div key={t} data-theme={t} className="theme-panel">
          <p className="theme-panel__label">{t}</p>
          <div className="row">
            <Tag tone="ok">Fit</Tag>
            <Tag tone="warm" mark="triangle">Doubt</Tag>
            <Tag tone="neg">Injured</Tag>
            <Tag tone="info" mark="diamond">On duty</Tag>
            <Tag>Off-spin</Tag>
          </div>
        </div>
      ))}
    </div>
  ),
};
