import { expect, within, userEvent, fn, waitFor } from './_shared';

export default {
  args: { value: 2, label: 'Shan Masood against spin', team: false, onChange: fn(), onReset: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole('slider', { name: 'Shan Masood against spin' });
    expect(slider).toHaveAttribute('aria-valuenow', '2');
    expect(slider).toHaveAttribute('aria-valuemin', '1');
    expect(slider).toHaveAttribute('aria-valuemax', '4');

    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(args.onChange).toHaveBeenLastCalledWith(3);
    await waitFor(() => expect(slider).toHaveAttribute('aria-valuenow', '3'));
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(slider).toHaveAttribute('aria-valuenow', '4'));
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(slider).toHaveAttribute('aria-valuenow', '3')); // stopped at Go hard, then back one

    await userEvent.click(canvas.getByRole('button', { name: 'Less aggressive' }));
    await waitFor(() => expect(slider).toHaveAttribute('aria-valuenow', '2'));
    await userEvent.click(canvas.getByRole('button', { name: /back to the team approach/ }));
    expect(args.onReset).toHaveBeenCalledTimes(1);
  },
};
