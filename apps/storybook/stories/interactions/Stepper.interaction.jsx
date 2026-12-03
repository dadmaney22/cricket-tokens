import { expect, within, userEvent, fn, waitFor } from './_shared';

export default {
  args: { label: 'Overs', value: 10, min: 1, max: 12, unit: 'ov', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    await userEvent.click(buttons[1]);
    expect(args.onChange).toHaveBeenLastCalledWith(11);
    await waitFor(() => expect(canvas.getByText(/11/)).toBeVisible());
    await userEvent.click(canvas.getAllByRole('button')[0]);
    expect(args.onChange).toHaveBeenLastCalledWith(10);
  },
};
