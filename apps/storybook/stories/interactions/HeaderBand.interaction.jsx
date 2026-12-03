import { useState } from 'react';
import { h, kit, expect, within, userEvent, fn, page, waitFor } from './_shared';

const found = [
  { id: 'p-babar', name: 'Babar Azam', role: 'role-batter', line: 'Pakistan, batter, 9 Tests', meta: 'Player' },
  { id: 'p-babar2', name: 'Babar Hussain', role: 'role-batter', line: 'Pakistan, batter, 3 Tests', meta: 'Player' },
];
const FIELD = 'Search players, sides, competitions and venues';

// The screen holds only what it is told (open, the words) and says what the words find. The highlight, the keys
// and the way back to the Search button are the band's own (README, "The search's keys").
function Band({ onOpenResult, onClosed }) {
  const { HeaderBand, SearchResults } = kit();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const items = value ? found.filter((p) => p.name.toLowerCase().includes(value.toLowerCase())) : [];
  return h(HeaderBand, {
    team: 'PAK', main: ['Hub', 'Squad', 'Match day'], active: 'Squad', subs: ['Players', 'Selection'], sub: 'Players',
    clock: { date: 'Mon 1 Jun 2026' },
    search: {
      open, value, label: FIELD, placeholder: 'Search',
      onOpen: () => setOpen(true),
      onClose: () => { setOpen(false); setValue(''); onClosed(); },
      onChange: (e) => setValue(e.target.value),
      results: items.length ? h(SearchResults, { groups: [{ name: 'Players', count: items.length, items }], onOpen: (item) => onOpenResult(item.id) }) : undefined,
    },
  });
}

export default {
  args: { onOpenResult: fn(), onClosed: fn() },
  render: (args) => h(Band, args),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    await user.click(canvas.getByRole('button', { name: /Search/ }));
    const field = await canvas.findByLabelText(FIELD);
    expect(canvas.getByRole('search')).toBeVisible();
    expect(field).toHaveFocus();

    await user.keyboard('babar');
    const list = await page().findByRole('listbox');
    const [first, second] = within(list).getAllByRole('option');
    expect(canvas.getByRole('combobox', { name: FIELD })).toBe(field);
    expect(field).toHaveAttribute('aria-expanded', 'true');
    expect(field).toHaveAttribute('aria-controls', list.id);
    expect(field).not.toHaveAttribute('aria-activedescendant');

    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(field).toHaveAttribute('aria-activedescendant', first.id));
    expect(first).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(field).toHaveAttribute('aria-activedescendant', second.id));
    expect(second).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowDown}'); // a list does not go round
    expect(field).toHaveAttribute('aria-activedescendant', second.id);
    await user.keyboard('{ArrowUp}');
    await waitFor(() => expect(field).toHaveAttribute('aria-activedescendant', first.id));
    expect(field).toHaveFocus();

    await user.keyboard('{ArrowDown}{Enter}');
    expect(args.onOpenResult).toHaveBeenLastCalledWith('p-babar2');

    await user.keyboard('{Escape}');
    await waitFor(() => expect(page().queryByRole('listbox')).toBeNull());
    expect(args.onClosed).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(canvas.getByRole('button', { name: /Search/ })).toHaveFocus());
  },
};
