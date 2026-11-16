import { Card } from './Card.jsx';
import { Button } from './Button.jsx';
import { Tag } from './Tag.jsx';

export default {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: { title: 'Opening batter', tone: 'default', children: 'Averages 48.2 this season. Bats at one or two.' },
  argTypes: { tone: { control: 'inline-radio', options: ['default', 'warning', 'negative'] } },
};

export const Playground = {};

/** Three components together: what a screen is actually built from. */
export const Composed = {
  render: () => (
    <div className="side-by-side">
      <Card title="Selection">
        <div className="stack">
          <div className="row">
            <Tag tone="ok">Fit</Tag>
            <Tag tone="info" mark="none">ODI</Tag>
          </div>
          <span>Eleven named, one change from the last match.</span>
          <div className="row">
            <Button variant="primary">Confirm the XI</Button>
            <Button>Back</Button>
          </div>
        </div>
      </Card>
      <Card title="Workload" tone="warning">
        <div className="stack">
          <div className="row"><Tag tone="warm" mark="triangle">Near limit</Tag></div>
          <span>Your opening bowler has bowled 38 overs in nine days.</span>
          <div className="row"><Button variant="alert">Rest him</Button></div>
        </div>
      </Card>
      <Card title="Declaration" tone="negative">
        <div className="stack">
          <div className="row"><Tag tone="neg">Cannot undo</Tag></div>
          <span>Declare at 412/6, a lead of 238.</span>
          <div className="row"><Button variant="danger">Declare</Button><Button variant="quiet">Not yet</Button></div>
        </div>
      </Card>
    </div>
  ),
};
