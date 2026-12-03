import { expect, within, userEvent, fn } from './_shared';

export default {
  args: { label: 'Continue', sub: '2 decisions waiting', alert: true, count: 2, onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /Continue/ });
    expect(button).toHaveAccessibleName(/2/);
    await userEvent.click(button);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
