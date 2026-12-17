# Lighthouse Concierge Services website

Website for Lighthouse Concierge Services, built with [Astro](https://astro.build) as plain static files.

## Requirements

- [Node.js](https://nodejs.org) 22.23.4 or newer
- npm (included with Node.js)

## Run locally

1. Install the dependencies:

   ```sh
   npm ci
   ```

2. Start the development server:

   ```sh
   npm run dev
   ```

3. Open http://localhost:4321/ in your browser. The page reloads when you save a change.

Press `Ctrl+C` in the terminal to stop the server.

## Build and preview

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run build`   | Builds the site into `dist/`. Those files are what gets hosted. |
| `npm run preview` | Serves the built `dist/` folder at http://localhost:4321/.      |

## Troubleshooting on Windows 11

If `npm run dev` or `npm run build` fails with `Cannot find native binding` or `An Application Control policy has blocked this file`, Windows Smart App Control is blocking the native files that Astro and its bundler use. Fix it in one of two ways:

- Turn off Smart App Control in **Windows Security > App & browser control > Smart App Control settings**. This affects the whole computer, and some Windows versions can't turn it back on without resetting Windows.
- Run the project inside [WSL](https://learn.microsoft.com/windows/wsl/), from the Linux file system, after running `npm ci` there.
