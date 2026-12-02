# Contributing

Use Node.js 22 and npm. Install dependencies with `npm ci` when a lockfile is present, otherwise `npm install`. Run `npm run build` before submitting a pull request. Test the affected editor, import/export and playback workflows in a modern browser.

Keep changes focused. Preserve versioned project compatibility and avoid editor dependencies in the game runtime. Add matching keys to both locale JSON dictionaries for UI changes. Do not commit generated builds, dependencies, private projects or credentials.

Report bugs with browser version, reproduction steps, expected behavior and a minimal shareable example. Do not submit media you lack permission to redistribute.
