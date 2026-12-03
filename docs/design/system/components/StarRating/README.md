# StarRating

The honest face of an uncertain estimate.

```jsx
<StarRating value={0.78} />
<StarRating value={0.62} potential={0.8} label="Between three and four stars, potential" />
```

'potential' is an outlined EXTENSION, never a second rating: Player.Potential is hidden by design and is never resolved to a point. **Solid is what he has shown, outlined is what he might become** (P2-09, 2026-11-03): the span had been a faded fill, 1.9:1 against the track in the dark theme (1.5 light), so its end was barely seen (U5's N8). The outline is the full gold, 9.3:1 against the panel along the star's edge, and filled against hollow survives greyscale. The accessible label is the number the sighted user was deliberately not given — resolved in favour of parity, because a star rating with no accessible name is only a picture.

Gold (`--rating-fill`) on a grey track, as the concept draws its stars.

**A scouts' range is the same span** (X-34, 2026-11-03): another side's man, whose ability the manager knows only as the scouts' opinion, is `value` the low end and `potential` the high, with the label saying so ("Ability between 3 and 4 stars, scouts' opinion"). No second form: solid is what the scouts are sure of, outlined is how far their opinion runs. **Say the range in words beside it** ("3 to 4", Text's caption) wherever it is read at a glance: the outline now shows where it ends, but half a star is a small thing to count, and the words are the figure. The same holds for potential on a profile ("4 to 4.5").

`size` is a pixel number (the default is 14) or a CSS length, so a token can be passed: `size="var(--icon-size)"`.
