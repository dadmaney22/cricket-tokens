# AttributeRow

One attribute. Technical and physical attributes are a graded number from 1 to 20. Mental and hidden ones are a range, because the scouts only know them to a band.

```jsx
<AttributeRow label="Technique v spin" value={18} isKey />
<AttributeRow label="Composure" range={[16, 19]} isKey />
```

The number sits in a dark box and its colour steps with the grade: 16 and over mint, 12 to 15 lime, 8 to 11 white, under 8 muted. The number is always printed, so colour is the second signal. Potential is NOT shown this way; it stays as stars.
