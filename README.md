# EcoSync

EcoSync is a responsive sustainability tracking and rewards demo for UAE households. Explore sample electricity and water usage, insights, leaderboards, and rewards. Profile changes and demo redemptions are saved in the browser's local storage on the current device.

## Run locally

Install Node.js 22.12 or newer and npm, then run

```bash
git clone https://github.com/Krshn-A/EcoSync.git
cd EcoSync
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Verify and build

```bash
npm run lint
npm test
npm run build
npm run preview
```

The build includes TypeScript checks and writes the static site to `dist/`. The preview command serves that build locally.

## Publish with GitHub Pages

1. In GitHub, open **Settings > Pages > Build and deployment** and select **GitHub Actions** as the source.
2. Commit and push these files to the repository's `master` or `main` branch.
3. Open **Actions > Deploy EcoSync to GitHub Pages**. A push to either branch runs the workflow automatically. You can also select **Run workflow**.
4. After deployment, open the URL shown in the deployment job or Pages settings. The project URL is normally `https://krshn-a.github.io/EcoSync/`.

The workflow installs locked dependencies, runs lint and tests, builds the site, and deploys `dist/`. If organization policies restrict Actions or Pages, a repository administrator must enable them. No secrets are required.

## Other static hosts

Use `npm ci` as the install command, `npm run build` as the build command, and `dist/` as the output directory. For manual hosting, upload the contents of `dist/`. Relative asset paths and hash-based routes support deployment at a domain root or a subdirectory.

## Demo limitations

This is a client-side prototype. Usage, credits, rankings and rewards are sample data. Redemptions create local demo receipts and do not issue real vouchers. UAE Pass, DEWA and DIWA are not connected. There is no backend, authentication, cross-device synchronization, or real-time meter feed. A production service requires authorized integrations, a secure backend, server-side credit accounting and redemption fulfillment, and appropriate privacy controls.

To reset the demo, remove the `ecosync-demo-v1` key from the site's browser storage.
