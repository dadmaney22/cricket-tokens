import { useState } from 'react';
import { h, kit, expect, within, userEvent, fn, page, waitFor } from './_shared';

// README / K3 (B9): focus moves in when it opens (to the control marked data-autofocus), Tab and Shift+Tab
// stay inside, Escape closes it, and focus goes back to what opened it.
function Page({ onClosed }) {
  const { Modal } = kit();
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); onClosed(); };
  return h('div', null,
    h('button', { onClick: () => setOpen(true) }, 'Show the wicket'),
    h('button', null, 'Behind the dialog'),
    open && h(Modal, {
      title: 'Wicket', sub: 'Duckett b Shaheen 38 (61)', onClose: close,
      actions: h('div', null, h('button', { onClick: close }, 'Close'), h('button', { 'data-autofocus': '', onClick: close }, 'Continue')),
    }, h('button', null, 'Review the ball')));
}

export default {
  args: { onClosed: fn() },
  render: (args) => h(Page, args),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const opener = canvas.getByRole('button', { name: 'Show the wicket' });
    await userEvent.click(opener);

    const dialog = await page().findByRole('dialog', { name: 'Wicket' });
    await waitFor(() => expect(dialog).toBeVisible());
    await waitFor(() => expect(within(dialog).getByRole('button', { name: 'Continue' })).toHaveFocus());

    // Tab goes round inside, never out to the button behind.
    const inside = ['Review the ball', 'Close', 'Continue'].map((name) => within(dialog).getByRole('button', { name }));
    await userEvent.tab();
    expect(inside[0]).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(inside[2]).toHaveFocus();
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    expect(dialog.contains(document.activeElement)).toBe(true);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page().queryByRole('dialog')).toBeNull());
    expect(args.onClosed).toHaveBeenCalledTimes(1);
    expect(opener).toHaveFocus();
  },
};
