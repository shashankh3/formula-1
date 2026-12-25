# Repository & Deployment Rules

## Canonical Production Website

This repository (`shashankh3/formula-1`, branch `main`) has **one** canonical production website:

- **URL:** `https://quantflow-reserve.vercel.app` (web workspace at `/app`)
- **Vercel project name:** `quantflow-reserve`
- **Vercel project ID:** `prj_05NRT6a3olCcpislq8BkbOQZak9f`
- **Vercel team:** `shasha's projects` (`shashas-projects-88539e22`, ID `team_dlgWfrBsGHBLuAb1rTGBLGEQ`)
- **Build settings:** `buildCommand: "npm run build:web"`, `outputDirectory: "web-dist"`, `framework: null`, Node `22.x`

## Rules for All Local and Remote Threads

1. **Never create a new Vercel project or duplicate website instance** (do not call `create_project` or `create_git_project`).
2. **Always push web changes to `origin/main` on `shashankh3/formula-1`.**
3. If deploying manually via Vercel API/MCP/CLI, always target `quantflow-reserve` (`prj_05NRT6a3olCcpislq8BkbOQZak9f`) — never `quantflow-web` (`prj_MgH3wp1vDM31qrk2uQynNuabJLXs` / `quantflow-web-ebon.vercel.app`), which is the deprecated duplicate project.
4. Always verify the live site at `https://quantflow-reserve.vercel.app` and `https://quantflow-reserve.vercel.app/app` (do not assume another `*.vercel.app` URL is production).
5. Because `web-app` stores device auth and local state (`localStorage`) per origin, keep the canonical origin `https://quantflow-reserve.vercel.app` unchanged.
6. **Always publish Expo OTA updates to both `preview` and `production` branches** whenever mobile (`src/`, `App.tsx`) or shared (`shared/`) changes are pushed — never leave a change web-only unless the user explicitly asks to skip OTA.

## Key Commands

- Type check: `npm run ts:check`
- Build website bundle: `npm run build:web` (outputs to gitignored `web-dist/`)
- Publish mobile OTA (`preview`): `npx --yes eas-cli update --branch preview --message "<summary>" --environment preview --non-interactive`
- Publish mobile OTA (`production`): `npx --yes eas-cli update --branch production --message "<summary>" --environment production --non-interactive`
