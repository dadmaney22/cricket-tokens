# MomentWord

"Four", "Six" or "Out" across the Sit back scene. It does not stop play and never takes a click.

```jsx
<MomentWord sequence={word.sequence} tone="boundary">Four</MomentWord>
<MomentWord sequence={7} tone="wicket" fast>Out</MomentWord>
```

`sequence` rises with each word, so the same word twice still plays. It arrives over `--duration-moment`, stays for `--duration-ceremony` and goes. `fast` (play at ×4) draws it at `--font-word-fast` and for half as long. **Under reduced motion it appears in place and is removed after `--duration-hold`**: it does not stay until the next ball.

`tone` is the outcome's own colour: `boundary` the accent, `wicket` the negative. A screen reader is told by the screen's line of commentary, not by this part, so the frame it sits in hides it.
