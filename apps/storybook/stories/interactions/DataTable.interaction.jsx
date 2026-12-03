import { useState } from 'react';
import { h, kit, expect, within, userEvent, fn } from './_shared';

const columns = [
  { key: 'name', label: 'Batter', sortable: true, strong: true },
  { key: 'runs', label: 'Runs', numeric: true, sortable: true },
  { key: 'balls', label: 'Balls', numeric: true },
];
const rows = [
  { id: 'a', name: 'Babar Azam', runs: 54, balls: 71 },
  { id: 'b', name: 'Fakhar Zaman', runs: 12, balls: 20 },
  { id: 'c', name: 'Shan Masood', runs: 87, balls: 140 },
];

// A screen owns the order: the table reports the column pressed (onSort) and draws the direction it is
// given (`sort`, aria-sort on the head). This holds both the way a screen would.
function Sortable({ onSort, onSelect }) {
  const { DataTable } = kit();
  const [sort, setSort] = useState({ key: 'name', dir: 'asc' });
  const ordered = [...rows].sort((p, q) => (typeof p[sort.key] === 'number' ? p[sort.key] - q[sort.key] : p[sort.key].localeCompare(q[sort.key])) * (sort.dir === 'asc' ? 1 : -1));
  return h(DataTable, {
    columns, rows: ordered, sort, onSelect,
    onSort: (key) => { onSort(key); setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' })); },
  });
}

export default {
  args: { onSort: fn(), onSelect: fn() },
  render: (args) => h(Sortable, args),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const names = () => canvas.getAllByRole('row').slice(1).map((r) => within(r).getAllByRole('cell')[0].textContent);
    expect(names()).toEqual(['Babar Azam', 'Fakhar Zaman', 'Shan Masood']);
    expect(canvas.getByRole('columnheader', { name: /Batter/ })).toHaveAttribute('aria-sort', 'ascending');

    await userEvent.click(canvas.getByRole('button', { name: /Runs/ }));
    expect(args.onSort).toHaveBeenLastCalledWith('runs');
    expect(names()).toEqual(['Fakhar Zaman', 'Babar Azam', 'Shan Masood']);
    expect(canvas.getByRole('columnheader', { name: /Runs/ })).toHaveAttribute('aria-sort', 'ascending');

    await userEvent.click(canvas.getByRole('button', { name: /Runs/ }));
    expect(names()).toEqual(['Shan Masood', 'Babar Azam', 'Fakhar Zaman']);
    expect(canvas.getByRole('columnheader', { name: /Runs/ })).toHaveAttribute('aria-sort', 'descending');

    // Balls is not sortable: its head is not a button.
    expect(canvas.queryByRole('button', { name: /Balls/ })).toBeNull();

    await userEvent.click(canvas.getByText('Babar Azam'));
    expect(args.onSelect).toHaveBeenCalledTimes(1);
  },
};
