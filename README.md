# wouter #542 reproduction

Reproduction for [molefrog/wouter#542](https://github.com/molefrog/wouter/issues/542):
"`<Link>` doesn't work with hash activated".

**Live:** https://brunmartins.github.io/wouter-542-repro/

Both folders are the reporter's CodeSandbox project (Create React App, React 18.2,
TypeScript), with the same `package.json`. `wouter` is `^3.7.1`, locked to **3.13.0**
(latest) by `package-lock.json`.

| Folder | What it is | Open |
|---|---|---|
| [`broken/`](broken) | The reporter's code, unchanged | [live](https://brunmartins.github.io/wouter-542-repro/broken/) · [StackBlitz](https://stackblitz.com/github/BrunMartins/wouter-542-repro/tree/main/broken) |
| [`fixed/`](fixed) | Same code, `<Router>` moved up (only `src/index.tsx` and `src/Routes.tsx` change) | [live](https://brunmartins.github.io/wouter-542-repro/fixed/) · [StackBlitz](https://stackblitz.com/github/BrunMartins/wouter-542-repro/tree/main/fixed) |

## What happens

In `broken/`, `<Router hook={useHashLocation}>` only wraps the `<Switch>` in `Routes.tsx`.
The link rows in `App.tsx` are siblings of it, so their `<Link>`s use wouter's default
**browser** location:

| Row | Result in `broken/` | Why |
|---|---|---|
| Links `to="/project/123"` | URL becomes `/project/123`, view stays Home | browser-location `pushState` of a path; the hash router doesn't look at the path |
| Links `to="#/project/123"` | URL becomes `…/#/project/123`, view stays Home until reload | `pushState` doesn't fire `hashchange`, so the hash router isn't notified |
| Same links + `onClick={() => navigate(…)}` from `useHashLocation()` | works | the hash hook's `navigate` dispatches `hashchange` |
| Buttons calling `useHashLocation()`'s `navigate` | works | same |

In `fixed/`, every row works.

Fix (`git diff --no-index broken/src fixed/src`):

```diff
 // src/index.tsx
-    <App />
+    <Router hook={useHashLocation}>
+      <App />
+    </Router>

 // src/Routes.tsx
-    <Router hook={useHashLocation}>
-      <Switch>…</Switch>
-    </Router>
+    <Switch>…</Switch>
```

## Side note: `##/` hrefs

In `fixed/`, the links written as `to="#/project/123"` render `href="##/project/123"`,
because the hash Router's `hrefs()` prepends another `#`. Clicking works, but opening
that href directly (new tab, copy link) leaves `location.hash === "##/project/123"`,
which wouter reads as `/#/project/123` and the app shows 404 Not Found.

## Run locally

Requires Node.js 18+ and npm. The scripts use POSIX shell syntax (Linux, macOS, WSL).

```bash
git clone https://github.com/BrunMartins/wouter-542-repro.git
cd wouter-542-repro
npm install              # installs both apps (runs `npm ci` in broken/ and fixed/)
npm run start:broken     # http://localhost:3000
npm run start:fixed      # http://localhost:3001 (in a second terminal)
```

Both start scripts set `FAST_REFRESH=false`. That only turns off hot reloading, which
avoids a Create React App dev-server error and doesn't affect routing.

Without the root scripts: `cd broken && npm ci && FAST_REFRESH=false npm start`
(same for `fixed`, with `PORT=3001`).
