import { expect, within, userEvent, fn, waitFor } from './_shared';

export default {
  args: { label: 'Highlights only', checked: false, onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox', { name: 'Highlights only' });
    expect(box).not.toBeChecked();
    await userEvent.click(box);
    await waitFor(() => expect(box).toBeChecked());
    expect(args.onChange).toHaveBeenCalledTimes(1);
    box.focus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(box).not.toBeChecked());
    expect(args.onChange).toHaveBeenCalledTimes(2);
  },
};
