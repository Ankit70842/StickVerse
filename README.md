# StickVerse

![Remotion](https://img.shields.io/badge/Remotion-4-0B84F3)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111827)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

StickVerse is a Remotion and React workspace for short, vertical animated explainers. The current source registers three 9:16 pilot compositions; it is a collection of video experiments, not a packaged end-user application.

### Visual language

The pilot compositions use custom illustrated scene plates. These are source assets used by the video scenes, not screenshots of a rendered final video.

<img src="public/assets/plate_relaxed.png.png" alt="Illustrated relaxed scene plate used by a StickVerse pilot" width="360">
<img src="public/assets/plate_doorway.png.png" alt="Illustrated doorway scene plate used by a StickVerse pilot" width="360">

## Features

- Three 1080 x 1920 compositions at 30 fps: `Pilot`, `Pilot2`, and `Pilot3`.
- Animated scenes composed from React components, text, shapes, images, and audio.
- Remotion Studio preview and command-line rendering.

## Technology stack

| Area | Technology |
|---|---|
| Video composition and rendering | Remotion 4 |
| UI and scene components | React 19, TypeScript 5 |
| Runtime and package scripts | Node.js, npm |

Composition registration lives in `src/Root.tsx`; the three video compositions are in `src/Pilot.tsx`, `src/Pilot2.tsx`, and `src/Pilot3.tsx`. Their local image and audio assets are under `public/`.

```mermaid
flowchart LR
    Components[React scene components] --> Composition[Registered Remotion composition]
    Assets[Illustrations and audio in public/] --> Composition
    Composition --> Studio[Remotion Studio preview]
    Composition --> Render[Local MP4 render]
```

## Prerequisites and setup

Install a current Node.js LTS release with npm, then install the locked dependencies:

```powershell
npm ci
```

## Preview and render

```powershell
npm run studio
npm run render
```

`npm run render` renders the `Pilot` composition to `out/pilot.mp4`. To render another registered composition:

```powershell
npx remotion render src/index.ts Pilot2 out/pilot2.mp4
npx remotion render src/index.ts Pilot3 out/pilot3.mp4
```

Render output is local and ignored by Git. No environment variables or external services are required for the included compositions.

## Development status and limitations

This is an experimental pilot workspace. It does not provide a general video editor, content-management system, or publishing integration. Some scripts and reference materials are local working files and are intentionally not included. No project-level license has been selected; the Remotion and other dependency terms remain separate.
