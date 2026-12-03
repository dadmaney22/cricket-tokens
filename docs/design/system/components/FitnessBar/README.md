# FitnessBar

Days until fit, as a proportion of the lay-off.

```jsx
<FitnessBar />
<FitnessBar daysOut={35} daysRemaining={21} detail="Side strain" dueBack="6 Jul" />
```

The return date prints beside the bar, because 'back on 6 June' is the fact a manager selects against; a bar alone answers how bad and not when.

## Motion

The fill grows from nothing when first drawn and moves to a new value, as Meter's does.
