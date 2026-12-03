import { expect, within, userEvent, fn, waitFor } from './_shared';

export default {
  args: { label: 'Club name', placeholder: 'Type a name', value: '', onChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Club name' });
    await userEvent.click(field);
    expect(field).toHaveFocus();
    await userEvent.keyboard('Lahore');
    expect(args.onChange).toHaveBeenCalledTimes(6);
    await waitFor(() => expect(field).toHaveValue('Lahore'));
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => expect(field).toHaveValue('Lahor'));
  },
};
