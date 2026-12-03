import { useState } from 'react';
import { h, kit, expect, within, userEvent, fn, page, waitFor } from './_shared';

// K3 (B9): a popover takes focus when opened from a focused control, closes on Escape and gives focus
// back; unlike a modal it does not trap Tab.
function Page({ onClosed }) {
  const { Popover } = kit();
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); onClosed(); };
  return h('div', null,
    h('button', { onClick: () => setOpen(true) }, 'Conditions'),
    open && h(Popover, { title: 'Columns', onClose: close, footer: h('button', null, 'Apply') },
      h('input', { 'aria-label': 'Filter' })),
    h('button', null, 'Outside'));
}

export default {
  args: { onClosed: fn() },
  render: (args) => h(Page, args),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Conditions' });
    await userEvent.click(opener);

    const close = await page().findByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    await waitFor(() => expect(canvas.getByText('Columns')).toBeVisible());

    // Tab walks on, out of the popover: it is not a trap.
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    expect(canvas.getByRole('button', { name: 'Outside' })).toHaveFocus();

    close.focus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByText('Columns')).toBeNull());
    expect(args.onClosed).toHaveBeenCalledTimes(1);
    expect(opener).toHaveFocus();
  },
};
