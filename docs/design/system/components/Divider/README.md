# Divider

A horizontal rule: faint between rows, stronger between sections.

```jsx
<Divider />
<Divider variant="section" />
<Divider variant="marker" label="You last looked here" aria-label="You last looked here, 5 new" />
```

`rule` (the default) is `--divider`, deliberately faint: in a dense table the whitespace does the separating and the line only stops long rows wandering. `section` is `--border`, between the sections of a card or a rail. It sets no margin; the space around it belongs to the part that places it.

`marker` (P2-02, the hub, U2, 2026-11-03) says where something falls in a list: its `label` at the start in the label role and the accent, the line after it in `--accent-border`. *You last looked here* is the one use so far, in the inbox and in News: everything above it is new since the manager last looked (the save's watermark). It is a separator named by its label (give `aria-label` to add the count), never pressable, and the label is never the only signal of what is new: the rows above it carry their unread dot and their weight. In the app: `atoms:Divider` with a Marker kind.
