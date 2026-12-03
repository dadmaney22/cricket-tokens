import { expect, within, userEvent, fn } from './_shared';

export default {
  args: { trail: [{ label: 'Squad', value: 'squad' }, { label: 'Players', value: 'players' }, 'Babar Azam'], onNavigate: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Players' }));
    expect(args.onNavigate).toHaveBeenLastCalledWith('players');
    canvas.getByRole('button', { name: 'Squad' }).focus();
    await userEvent.keyboard('{Enter}');
    expect(args.onNavigate).toHaveBeenLastCalledWith('squad');
    // The last crumb is where you are: not a control.
    expect(canvas.queryByRole('button', { name: 'Babar Azam' })).toBeNull();
    expect(canvas.getByText('Babar Azam')).toBeVisible();
  },
};
