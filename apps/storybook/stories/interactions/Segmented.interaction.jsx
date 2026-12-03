import { expect, within, userEvent, fn, waitFor } from './_shared';

const reason = 'No season before 2026 in this career.';

// README: one tab stop; the arrow keys move the choice. An option with a `reason` is greyed and focusable:
// the arrows stop on it so the reason is heard, but never choose it.
export default {
  args: {
    label: 'Period',
    variant: 'boxed',
    options: ['All', 'Since 2026', 'This season', { value: 'Last season', label: 'Last season', reason }],
    value: 'This season',
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole('radiogroup', { name: 'Period' });
    expect(within(group).getAllByRole('radio')).toHaveLength(4);
    expect(canvas.getByRole('radio', { name: 'This season' })).toBeChecked();

    await userEvent.tab();
    expect(canvas.getByRole('radio', { name: 'This season' })).toHaveFocus();

    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Since 2026' })).toBeChecked());
    expect(args.onChange).toHaveBeenLastCalledWith('Since 2026');

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'This season' })).toBeChecked());

    // The reason is in the option's name; the arrow stops on it and does not choose it.
    const calls = args.onChange.mock.calls.length;
    await userEvent.keyboard('{ArrowRight}');
    const greyed = canvas.getByRole('radio', { name: new RegExp(reason) });
    expect(greyed).toHaveFocus();
    expect(greyed).not.toBeChecked();
    expect(args.onChange.mock.calls.length).toBe(calls);
    expect(canvas.getByRole('radio', { name: 'This season' })).toBeChecked();
  },
};
