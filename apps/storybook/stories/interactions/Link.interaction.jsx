import { expect, within, userEvent, fn } from './_shared';

export default {
  args: { children: 'Open the scorecard', onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('button', { name: 'Open the scorecard' }) ?? canvas.getByRole('link', { name: 'Open the scorecard' });
    await userEvent.click(link);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    link.focus();
    await userEvent.keyboard('{Enter}');
    expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
