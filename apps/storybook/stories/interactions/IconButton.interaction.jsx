import { expect, within, userEvent, fn } from './_shared';

export default {
  args: { icon: 'undo', label: 'Undo the last change', onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Undo the last change' });
    await userEvent.click(button);
    expect(args.onClick).toHaveBeenCalledTimes(1);
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(args.onClick).toHaveBeenCalledTimes(2);
    await userEvent.keyboard(' ');
    expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};
