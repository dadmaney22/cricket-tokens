import { h, kit, expect, within, userEvent, fn, sleep } from './_shared';

// README: a click calls onClick. `hold` takes it only after --duration-hold-confirm (1.2s) held by the
// pointer or a key; letting go early cancels, and the press that ends it arms the button ("Press again to
// confirm") until a second press, by pointer or key, takes it. Every press here is a real one.
export default {
  args: { children: 'Play on', variant: 'primary', onClick: fn(), onHold: fn(), onLate: fn(), onKeys: fn() },
  render: ({ onHold, onLate, onKeys, ...args }) => {
    const { Button } = kit();
    return h('div', { style: { display: 'flex', gap: 12 } },
      h(Button, args),
      h(Button, { hold: true, variant: 'danger', onClick: onHold }, 'Declare'),
      h(Button, { hold: true, variant: 'danger', onClick: onLate }, 'Leave'),
      h(Button, { hold: true, variant: 'danger', onClick: onKeys }, 'Retire'));
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // One user throughout: a press and its release must come from the same pointer.
    const user = userEvent.setup();

    await user.click(canvas.getByRole('button', { name: 'Play on' }));
    expect(args.onClick).toHaveBeenCalledTimes(1);

    // Held for the whole hold: taken once, and only then.
    const declare = canvas.getByRole('button', { name: /Declare/ });
    expect(declare).toHaveAccessibleDescription('Hold to confirm, or press twice.');
    await user.pointer({ keys: '[MouseLeft>]', target: declare });
    await sleep(500);
    expect(args.onHold).not.toHaveBeenCalled();
    await sleep(900);
    expect(args.onHold).toHaveBeenCalledTimes(1);
    await user.pointer({ keys: '[/MouseLeft]', target: declare });
    expect(args.onHold).toHaveBeenCalledTimes(1);

    // Let go early: nothing taken, and the button arms; a second real press takes it.
    const leave = canvas.getByRole('button', { name: /Leave/ });
    await user.pointer({ keys: '[MouseLeft>]', target: leave });
    await sleep(300);
    await user.pointer({ keys: '[/MouseLeft]', target: leave });
    expect(args.onLate).not.toHaveBeenCalled();
    const armed = await canvas.findByRole('button', { name: /Press again to confirm/ });
    await user.click(armed);
    expect(args.onLate).toHaveBeenCalledTimes(1);

    // From the keyboard: held to the end takes it once; a tap arms and a second tap takes it.
    const retire = canvas.getByRole('button', { name: /Retire/ });
    retire.focus();
    await user.keyboard('{Enter>}');
    await sleep(1400);
    await user.keyboard('{/Enter}');
    expect(args.onKeys).toHaveBeenCalledTimes(1);
    await user.keyboard(' ');
    await canvas.findByRole('button', { name: /Press again to confirm/ });
    expect(args.onKeys).toHaveBeenCalledTimes(1);
    await user.keyboard(' ');
    expect(args.onKeys).toHaveBeenCalledTimes(2);
  },
};
