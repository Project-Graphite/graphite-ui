# Development

## Checks

From the package folder:

```sh
npm ci
npm run lint
npm run build
```

`build` type-checks, compiles `dist/` and builds the preview. `lint` runs oxlint on `src` and `preview`.

## The component preview

```sh
npm run preview:dev
```

This starts a Vite app that shows every component in every state. The preview is built in CI and is not published.

## Try a change in an app

```sh
npm run build && npm pack
npm install --no-save <path to the .tgz>
```

Run the second command in the app.

## Release

Pushing a tag such as `v1.3.5` runs the `Release` workflow, which builds the package and publishes the tarball as a GitHub release. Merging to `main` only runs checks. The tag must match `version` in `package.json`.

## Layout

| Folder | What is in it |
| --- | --- |
| `src/components` | The React components |
| `src/theme.css`, `src/theme.ts` | The tokens and the Material UI theme |
| `src/lib` | Small helpers such as `timeAgo` and `useDismiss` |
| `preview` | The component preview app |
