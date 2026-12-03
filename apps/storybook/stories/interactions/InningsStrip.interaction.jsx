import { expect, within, userEvent, fn, waitFor } from './_shared';

// K3 (B9): tabs with automatic activation. One tab stop on the chosen tab; the arrows choose and wrap; Home
// and End choose the ends.
export default {
  args: {
    label: 'Innings',
    variant: 'tabs',
    value: 'i1',
    items: [{ value: 'all', label: 'Match' }, { value: 'i1', label: 'PAK 1st', score: '312' }, { value: 'i2', label: 'ENG 1st', score: '287' }],
    onChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(canvas.getByRole('tab', { name: /PAK 1st/ })).toHaveAttribute('aria-selected', 'true');

    await userEvent.tab();
    expect(canvas.getByRole('tab', { name: /PAK 1st/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(canvas.getByRole('tab', { name: /ENG 1st/ })).toHaveFocus();
    expect(args.onChange).toHaveBeenLastCalledWith('i2');
    await waitFor(() => expect(canvas.getByRole('tab', { name: /ENG 1st/ })).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{ArrowRight}');
    expect(args.onChange).toHaveBeenLastCalledWith('all'); // round the end
    await userEvent.keyboard('{End}');
    expect(args.onChange).toHaveBeenLastCalledWith('i2');
    await userEvent.keyboard('{Home}');
    expect(args.onChange).toHaveBeenLastCalledWith('all');
  },
};
