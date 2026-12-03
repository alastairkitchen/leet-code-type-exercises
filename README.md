# TypeScript Browser Exercise Runner

Run each exercise in a browser and inspect its output in Chrome DevTools.

## Start

```sh
npm install
npm run dev
```

Open the local URL printed by the server, then open Chrome DevTools and select
the Console tab. Choose an exercise and click **Run exercise**.

## Add an exercise

Create a `.ts` file directly inside `exercises/`, such as
`exercises/reverse-string.ts`. The runner lists each file automatically and
transpiles it for the browser when you run it. Use `console.log()` to inspect
results. Refresh the page after adding a file.
