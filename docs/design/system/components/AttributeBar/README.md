# AttributeBar

An attribute, and how well it is known.

```jsx
<AttributeBar name="Technique v pace" value={17} rowFill />
<AttributeBar name="Technique v pace" value={13} low={10} high={16} rowFill />
```

Pass 'low' and 'high' and it draws the certainty band and prints a RANGE with an en dash; omit them and it prints the exact figure. One encoding throughout: the bar is always filled from zero and the band straddles its end. Never a decimal on an estimate.

## Motion

The value's fill grows from nothing when first drawn and moves to a new value, as Meter's does.
