# Game SDK
Export Game ZIP, extract into public/cutscenes/intro. Copy src/game and src/player into the game source (keep sibling paths). No React dependency.

```ts
import {loadCutscene} from './game';
const canvas = document.createElement('canvas');
canvas.width=1280; canvas.height=720;
document.body.append(canvas);
const player=await loadCutscene(canvas,'/cutscenes/intro/manifest.json',{
 onEvent(event){if(event==='complete'||event==='skip'){player.dispose();canvas.remove(); /* resume game */}}
});
// Call from a user click to allow browser audio.
player.play();
```
Pause game input and simulation before starting; resume on complete/skip. For Three.js use a DOM overlay or CanvasTexture with needsUpdate in the game loop. No Three.js dependency. Assets are preloaded into data URLs; large scenes increase memory. Browser autoplay rules apply.

Studio 1.1: update the SDK and player together. `loadCutscene` accepts `subtitleLanguage` and the returned player exposes `setSubtitleLanguage(language)`. Existing `setSubtitles(boolean)` still controls visibility.
