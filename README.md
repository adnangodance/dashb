# ScriptLinkRx Dashboard

React 18 application using Vite and Tailwind CSS.

## Development

```sh
pnpm install
pnpm dev
```

Open http://localhost:5173/dashb/.

## Production build

```sh
pnpm build
pnpm preview
```

The app uses the `/dashb/` base path. Pushes to `main` build and deploy the app
to https://adnangodance.github.io/dashb/ using GitHub Actions.

The Pages workflow names each artifact by run and attempt, waits until GitHub can
list that upload, and deploys the same named artifact. This prevents missing-upload
errors and duplicate artifact names when a failed deployment is retried.

Migrated the active app, product data, imported assets, styles, and favicon. Unused components, design exports, image-generation scripts, mockup outputs, email-signature projects, and repository history were omitted. The source project was preserved.
