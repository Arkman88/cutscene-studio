# Cutscene Studio

**A local-first, browser-based editor for cinematic 2D and 2.5D game cutscenes.**

![Version](https://img.shields.io/badge/version-1.0.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Vite](https://img.shields.io/badge/Vite-6-646CFF)
![Platform](https://img.shields.io/badge/platform-browser-lightgrey)

Cutscene Studio turns static illustrations, layered artwork, dialogue, music, and sound effects into animated cinematic sequences. It is designed for indie game developers, visual novel creators, and narrative designers who want to create atmospheric storytelling sequences without a full 3D cinematic pipeline.

Create a scene visually, fine-tune its declarative JSON, and export it as a portable project, standalone HTML, video, or a runtime-ready game package.

No backend, account, API key, or paid service is required to run the editor.

<!-- Add a screenshot here after capturing the current editor UI:
![Cutscene Studio editor](docs/images/editor.png)
-->

## Features

| Area | Capabilities |
| --- | --- |
| Storyboard and timeline | Shot ordering, drag-and-drop editing, duration adjustment, duplication, timeline zoom, scrubbing and fullscreen preview |
| Camera | Animated pan and zoom, linear and eased interpolation, brightness, cut, fade, dissolve and blur transitions |
| Layers | Transparent image overlays, keyframed position, scale, rotation and opacity, layer ordering, visibility, locking and depth-based parallax |
| Visual effects | Procedural steam, dust, smoke, sparks, light flicker, vignette, blur and basic color grading |
| Audio | Waveforms, clip placement, source offset, fades, looping, independent clip preview and a category mixer with mute and solo |
| Collaboration | Editable JSON, context ZIP export, revision-aware JSON patches and change review before application |
| Project management | Local draft autosave, portable ZIP projects, reference images, asset replacement and undo/redo for scene settings |
| Export | Standalone HTML, video with audio, JSON and game-ready asset packages |
| Game runtime | Lightweight TypeScript player with no React or Three.js dependency |

## Getting started

### Requirements

- Node.js 20.19+ or 22+
- npm
- A modern desktop browser (Chrome is recommended for video export)

### Run locally

From the repository root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`).

### Production build

```bash
npm run build
npm run preview
```

The build command runs TypeScript type checking before generating the production files in `dist/`.

> English is the default interface language. Use the EN / RU selector to switch languages.

## Online deployment

Enable GitHub Pages in repository Settings → Pages and select GitHub Actions as the source. The Pages workflow deploys `dist/` on pushes to `main` or manual runs. The live URL appears in the deployment summary.

## Quick start

1. Select **Open** (`Открыть`) and choose a sample ZIP from `examples/`, or select **Create** (`Создать`) to start from scratch. Save your existing project before opening another.
2. Import illustrations and audio files through the materials panel (`Материалы`).
3. Add images as shots and arrange them on the storyboard or timeline.
4. Configure shot duration, camera movement, transitions and subtitles in the shot inspector (`Кадр`).
5. Add transparent overlays in **Layers** (`Слои`) and animate their transforms with keyframes.
6. Add procedural effects in **Effects** (`Эффекты`) and adjust audio in **Sound** (`Звук`).
7. Preview the sequence, then select **Save as → Project (.zip)** (`Сохранить как`) to keep an editable backup.
8. Export HTML, video or a game package depending on your target platform.

The [Quiet Horizon example](examples/quiet-horizon.zip) demonstrates camera motion, layers, transitions and audio.

### Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Space | Play / pause |
| Ctrl / Cmd + Z | Undo |
| Ctrl / Cmd + Shift + Z | Redo |
| Double-click preview | Toggle fullscreen |
| Esc | Exit fullscreen |

## AI-assisted and collaborative editing

Cutscene Studio uses a declarative, versioned JSON scene format. External tools, collaborators and AI assistants can work with the same scene data without accessing the editor directly.

1. Open the **Exchange** (`Обмен`) tab and export a context ZIP.
2. Share the archive with a collaborator or an AI assistant.
3. Receive a JSON patch targeting the current project revision.
4. Paste the patch into the Exchange tab and validate it.
5. Review the proposed changes and apply them explicitly.

Patches are checked against the project ID and revision fingerprint to help prevent stale edits. JSON is treated as data, not executable code. New media files are imported separately.

There is no built-in AI service or automatic image generation; the exchange workflow is provider-independent.

See [the scene format documentation](docs/FORMAT.md) and [the schema](src/schema/index.ts).

## Export formats

| Format | Purpose |
| --- | --- |
| Project ZIP | Editable project with scene data, assets and references |
| JSON | Scene definition for programmatic editing |
| Context ZIP | Project archive with revision metadata and a patch example |
| HTML | Standalone browser playback |
| Game ZIP | Runtime manifest and referenced media assets |
| Video | Real-time recording at 1280 × 720, 30 FPS, including audio |

Video export uses browser MediaRecorder and Web Audio. WebM is the primary format; MP4 is available only when supported by the browser. Keep the editor tab active while recording. Cancelling an export discards the partial recording.

## Game integration

The editor and game runtime share the same Canvas-based playback core. The runtime can be used in a DOM overlay or integrated into a Three.js game through a `CanvasTexture`.

1. Select **Save as → Game Package (.zip)** in the editor.
2. Extract it into your game's public assets directory, for example `public/cutscenes/intro/`.
3. Copy `src/game/` and `src/player/` into your game's source tree, preserving their sibling directory structure.
4. Load the manifest and start playback from a user interaction to comply with browser audio autoplay restrictions.

```ts
import { loadCutscene } from './game';

async function playIntro() {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  document.body.append(canvas);

  const player = await loadCutscene(
    canvas,
    '/cutscenes/intro/manifest.json',
    {
      subtitles: true,
      onEvent(event) {
        if (event === 'complete' || event === 'skip') {
          player.dispose();
          canvas.remove();
          // Resume game input and simulation here.
        }
      },
    },
  );

  player.play();
  return player;
}
```

The runtime exposes `play()`, `pause()`, `stop()`, `seek()`, `skip()`, `setSubtitles()` and `dispose()`, as well as `time` and `duration` getters. Playback events include `start`, `pause`, `stop`, `complete` and `skip`.

See [Game SDK documentation](docs/GAME.md) for additional integration notes.

## Technology stack

- React 19 and TypeScript — editor interface and application logic
- Vite — development server and production build
- Canvas 2D — scene rendering and compositing
- Browser audio APIs and Web Audio — playback and video audio mixing
- MediaRecorder — video recording
- IndexedDB — local draft persistence
- Zod — scene schema validation
- JSZip — project and game package import/export

## Project structure

```text
cutscene-studio/
├── src/
│   ├── editor/       # Editor UI and inspectors
│   ├── timeline/     # Timeline editing
│   ├── schema/       # Versioned scene schema
│   ├── player/       # Shared rendering and playback core
│   ├── game/         # Standalone game runtime API
│   ├── exchange/     # Context export and JSON patches
│   ├── exporters/    # ZIP, HTML and video export
│   └── storage/      # IndexedDB persistence
├── examples/         # Downloadable sample projects
├── .github/          # Build and Pages workflows
├── docs/             # Format, runtime and release notes
└── package.json
```

## Project status and limitations

Version 1.0.1 prepares the editor for public release. The project and game manifest formats remain at version 1. See [release notes and acceptance checks](docs/RELEASE-1.0.md).

- Video export currently uses fixed 720p resolution and 30 FPS.
- Audio clips do not automatically move when shot durations change.
- Undo/redo covers scene settings, not replacement of binary media files.
- Image segmentation into independent layers is a manual asset preparation task.
- Procedural effect intensity is interpolated between start and end values; dedicated effect keyframe tracks are not available.
- Large projects may consume significant memory because assets are held as data URLs.
- IndexedDB drafts are tied to the browser origin and are not a substitute for ZIP backups.
- Full browser acceptance and production build verification of the 1.0 release candidate are pending.

## Contributing

Bug reports, feature suggestions and focused pull requests are welcome. When reporting an issue, include the browser version, reproduction steps, expected behavior and, if possible, a minimal project ZIP that reproduces the problem.

Keep changes compatible with the versioned scene format, preserve the shared playback core, and avoid introducing editor dependencies into the game runtime. Run `npm run build` and check the affected editor and export workflows before submitting changes.

## License

No license has been specified in the current distribution. Check with the repository owner before redistributing or reusing the source code or bundled media assets.

### Subtitle editor (1.1)

Open **Subtitles** to add timed cues, choose a language, import/export SRT or WebVTT, and edit text styling. Drag or resize subtitle clips on the timeline. Legacy shot subtitles migrate automatically. Video exports burn in the selected language; standalone HTML and the updated game SDK support language selection.
