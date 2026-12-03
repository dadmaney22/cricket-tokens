import { useState } from 'react';
import { h, kit, expect, within, userEvent, fn } from './_shared';

const groups = [
  { name: 'Players', count: 2, items: [
    { id: 'p1', name: 'Babar Azam', role: 'role-batter', line: 'Pakistan · Batter · 9 Tests', meta: 'Player' },
    { id: 'p2', name: 'Shaheen Afridi', role: 'role-fast-bowler', line: 'Pakistan · Fast bowler · 9 Tests', meta: 'Player' },
  ] },
  { name: 'Sides', count: 1, items: [{ id: 's1', name: 'Pakistan', code: 'PAK', line: 'Test side', meta: 'Side' }] },
];

function Results({ onKind, onOpen }) {
  const { SearchResults } = kit();
  const [kind, setKind] = useState('All');
  return h(SearchResults, { kinds: ['All', 'Players', 'Sides'], kind, onKind: (k) => { onKind(k); setKind(k); }, groups, onOpen });
}

export default {
  args: { onKind: fn(), onOpen: fn() },
  render: (args) => h(Results, args),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('listbox');
    expect(within(list).getAllByRole('option')).toHaveLength(3);

    await userEvent.click(within(list).getByRole('option', { name: /Shaheen Afridi/ }));
    expect(args.onOpen).toHaveBeenCalledTimes(1);
    expect(args.onOpen.mock.calls[0][0].id).toBe('p2');

    // The kind choice reports its word and shows the one chosen.
    await userEvent.click(canvas.getByRole('radio', { name: 'Sides' }));
    expect(args.onKind).toHaveBeenLastCalledWith('Sides');
    expect(canvas.getByRole('radio', { name: 'Sides' })).toBeChecked();
  },
};
