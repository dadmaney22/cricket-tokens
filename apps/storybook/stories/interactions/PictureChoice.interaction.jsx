import { expect, within, userEvent, fn, waitFor } from './_shared';

// K3 (B9): a radio group. One tab stop on the chosen radio; the arrows choose and wrap.
export default {
  args: {
    label: 'Batting style',
    value: 'a',
    options: [{ value: 'a', label: 'Orthodox' }, { value: 'b', label: 'Aggressive' }, { value: 'c', label: 'Defensive' }],
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    expect(canvas.getAllByRole('radio')).toHaveLength(3);
    expect(canvas.getByRole('radio', { name: /Orthodox/ })).toBeChecked();

    await userEvent.tab();
    expect(canvas.getByRole('radio', { name: /Orthodox/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(args.onChange).toHaveBeenLastCalledWith('b');
    await waitFor(() => expect(canvas.getByRole('radio', { name: /Aggressive/ })).toBeChecked());
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(args.onChange).toHaveBeenLastCalledWith('a'); // round the end
    await userEvent.click(canvas.getByRole('radio', { name: /Defensive/ }));
    expect(args.onChange).toHaveBeenLastCalledWith('c');
  },
};
