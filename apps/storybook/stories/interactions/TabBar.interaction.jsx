import { expect, within, userEvent, fn, waitFor } from './_shared';

// README, "Keyboard": a tablist with one tab stop on the chosen tab; Left and Right move and choose, going
// round; Home and End choose the ends.
export default {
  args: { tabs: ['Overview', 'Inbox', 'Calendar', 'Press'], value: 'Overview', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const tab = (name) => canvas.getByRole('tab', { name });
    const chosen = (name) => waitFor(() => expect(tab(name)).toHaveAttribute('aria-selected', 'true'));

    expect(canvas.getByRole('tablist', { name: 'Sections' })).toBeVisible();
    expect(canvas.getAllByRole('tab')).toHaveLength(4);
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true');
    expect(tab('Inbox')).toHaveAttribute('aria-selected', 'false');

    await user.tab();
    expect(tab('Overview')).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(tab('Inbox')).toHaveFocus();
    expect(args.onChange).toHaveBeenLastCalledWith('Inbox');
    await chosen('Inbox');

    await user.keyboard('{End}');
    await chosen('Press');
    await user.keyboard('{ArrowRight}'); // round the end
    await chosen('Overview');
    await user.keyboard('{ArrowLeft}');
    await chosen('Press');
    await user.keyboard('{Home}');
    await chosen('Overview');
    expect(tab('Overview')).toHaveFocus();

    // One tab stop: Tab leaves the row.
    await user.tab();
    expect(canvas.getByRole('tablist').contains(document.activeElement)).toBe(false);

    await user.click(tab('Calendar'));
    expect(args.onChange).toHaveBeenLastCalledWith('Calendar');
    await chosen('Calendar');
  },
};
