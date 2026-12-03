import { expect, within, userEvent, fn, page, waitFor } from './_shared';

// README: the WAI-ARIA select-only combobox. Enter/Space/Down open it on the chosen option; Up and Down
// move; typing jumps to the first option that starts with it; Enter chooses and closes; Escape closes
// without changing; focus stays on the control, the active option is its aria-activedescendant.
export default {
  args: { label: 'Format', options: ['Tests', 'ODIs', 'T20Is'], value: 'Tests', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const combo = canvas.getByRole('combobox', { name: /Format/ });
    expect(combo).toHaveAttribute('aria-expanded', 'false');

    await userEvent.tab();
    expect(combo).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(combo).toHaveAttribute('aria-expanded', 'true');
    const list = await page().findByRole('listbox');
    expect(within(list).getAllByRole('option')).toHaveLength(3);
    expect(combo).toHaveAttribute('aria-controls', list.id);

    // Down then Enter chooses the next option and closes.
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(args.onChange).toHaveBeenLastCalledWith('ODIs');
    await waitFor(() => expect(combo).toHaveAttribute('aria-expanded', 'false'));
    expect(combo).toHaveFocus();

    // Typing jumps to the first option that starts with it.
    await userEvent.keyboard('{ArrowDown}');
    expect(combo).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('T2{Enter}');
    expect(args.onChange).toHaveBeenLastCalledWith('T20Is');

    // Escape closes and changes nothing.
    const calls = args.onChange.mock.calls.length;
    await userEvent.keyboard('{Enter}{ArrowUp}{Escape}');
    await waitFor(() => expect(combo).toHaveAttribute('aria-expanded', 'false'));
    expect(args.onChange.mock.calls.length).toBe(calls);
  },
};
