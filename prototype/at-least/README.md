# "At least 4" page

One finished question page, to test before making the others. It isn't part of the live site.

- `steps.json`: the steps, keys and screenshot names. Set `checked` to `true` once every key has been tried on a real calculator.
- `screens/`: screenshots, named as in `steps.json` (for example `2-menu.png`).
- Build the page: `node prototype/at-least/build.mjs`, then open `at-least.html`.

## What to capture

Problem: 20 tries, 10% chance, at least 4. Start from the home screen, time yourself, and write down every key you press.

1. The empty Calculator page
2. The menu, just opened
3. The Probability menu
4. The Distributions list, on Binomial Cdf
5. The Binomial Cdf box, before typing
6. The box with all four numbers typed in
7. The answer (only for checking; the page never shows it)

## What to check

- Every key in `steps.json`, in order. `yours` marks the keys that change with the student's own numbers.
- Each `stuck` tip: does esc close the menu, does del erase a number, and does tab move to the next line?
