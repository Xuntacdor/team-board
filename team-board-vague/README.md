# Team Board — vague prompt version

Reproduction of Part A: the only instruction was:

```text
make me a team task board app
```

The agent chose plain HTML/CSS/JavaScript with no build step and no tests.

## Files

- `index.html` — markup for the form and three columns
- `styles.css` — all styling
- `app.js` — in-memory task list, add/move/delete

## Run it

Open `index.html` in a browser. There is no install or build step.

Or serve it:

```bash
npx serve .
```

## Known limitations (on purpose — this is the “vague” baseline)

- Tasks live only in memory: **reload the page and they are gone**.
- Empty titles are accepted and render as “(untitled)”.
- Titles are not length-limited.
- No created date is stored or displayed.
- No persistence, no tests, no validation.
