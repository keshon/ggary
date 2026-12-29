# GGary workspace pilot

This standalone React 19 app uses the private 0.1.2 package set. All operations run in memory. Refresh to reset.

## Getting started

Use Node 24 and npm from the repository root.

```sh
npm ci
npm run pilot:install
npm run pilot
```

Open the URL Vite prints. The source lives outside the npm workspace globs.
The installer packs core, icons, structure, theme-ggarry and react into vendor/
and updates this app's manifest and lockfile. The archives are local build outputs.
To move the app, copy this directory including vendor/ and public/ without
node_modules/ or dist/. Run npm ci and npm run build in the copy.

Import @ggary/theme-ggarry before workspace.css. The pilot exercises Button,
Checkbox, Dialog, Diff, Icon, Input, Log and SegmentedControl from @ggary/react.
Keep application layout in workspace.css. Scope page chrome to .topbar so it
cannot change the dialog header. Use a single owner for vertical spacing
within each group. The run checklist uses the 8px option gap.
Panel, Stack and Cluster supply the rest of the [composition rules](../../README.md#composition).

## Try the workflows

Operations starts with three selected nodes. Cancel to verify selection,
then confirm. The last selected node times out once. Retry and inspect the log.
In Agent review the diff, apply or decline and add a note. In Users search for
Kai and change the role. The owner is read-only. Switching views keeps state.

## Update and verify

To try another private version in PowerShell, set the version for the build.

```powershell
$env:GGARY_VERSION = '0.1.3-rc.1'
npm run pilot:install
Remove-Item Env:GGARY_VERSION
npm run pilot:check
```

Restart Vite after updating packages. The check builds this app and uses
Chrome to drive the production preview at 375px and 1360px. Use
GG_BROWSER_CHANNEL to select another installed Chromium channel.
The full package smoke checks are npm run smoke:react-packages and
npm run smoke:svelte-packages. No registry publication is required.
