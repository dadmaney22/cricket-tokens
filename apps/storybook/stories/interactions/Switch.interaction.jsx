import { expect, within, userEvent, fn, waitFor } from './_shared';

export default {
  args: { label: 'Take the new ball when due', checked: false, onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('switch', { name: 'Take the new ball when due' });
    expect(control).not.toBeChecked();
    await userEvent.click(control);
    await waitFor(() => expect(control).toBeChecked());
    expect(args.onChange).toHaveBeenCalledTimes(1);
    control.focus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(control).not.toBeChecked());
    expect(args.onChange).toHaveBeenCalledTimes(2);
  },
};
