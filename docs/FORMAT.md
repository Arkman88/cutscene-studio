# Формат v1
ZIP: cutscene.json, asset-types.json (имя → MIME), studio.json (references: массив имён), assets/<имя>. JSON описан в src/schema.ts. Время в секундах, zoom — множитель, x/y — доли размера холста. Смещения ограничиваются краями изображения. Переход применяется в начале кадра: cut, fade из чёрного, dissolve из предыдущего кадра, blur. Аудио: asset, start, duration, volume. JSON не исполняется как код. Импорт JSON сохраняет текущую библиотеку. Имена ресурсов должны совпадать точно. Для расширений в следующих версиях предусмотрите миграции схемы; текущая версия не сохраняет неизвестные поля.

## Обмен v0.4
Экспорт контекста — обычный ZIP проекта с context.json и patch-example.json.
Патч: {"version":1,"projectId":"...","base":"...","shots":[{"id":"...","changes":{"duration":7.3}}]}.
base берётся из context.json. Изменения адресуются по ID кадра. camera и transition заменяются целиком, не рекурсивно. title и audio опциональны; audio заменяет весь массив. Добавление/удаление кадров — через полный JSON. Новые файлы импортируются отдельно. Замена ресурса кнопкой ↻ сохраняет имя и ссылки. Проверка патча не меняет проект; применение доступно после проверки. Undo отменяет постановку, но не замену файла.

## v0.5: optional shot.layers
Layers are drawn bottom to top over the original shot image. Each layer has id, image (asset filename), name, visible, locked, depth (0–3), easing (linear or easeInOut), and keys (nonempty array). Each key has time (seconds relative to shot), x/y (fractions of canvas dimensions relative to center), scale (relative to contain fit), rotation (degrees), opacity (0–1). Depth scales camera movement. Keys beyond a shortened shot remain stored. Existing version 1 projects without layers retain their original format. A patch can replace the entire layers array using changes.layers. Use transparent PNG/WebP for isolated objects.

### v0.6 effects (optional shot field)
`effects` is an ordered array (max 32) of objects with `id`, `type` (steam, dust, smoke, sparks, flicker, vignette, blur, grade), `enabled`, `amount`, `endAmount` (0..1, linearly interpolated over shot), `x`, `y` (normalized screen coordinates), `size` (.01..1), `speed` (0..4), `color` (#RRGGBB). Effects are composited after layers and before transitions/subtitles. Old shots without effects are unchanged. Patch changes may replace the effects array. Blur and grade are global; not all parameters apply to every type.

## v0.7 audio
Optional clip fields: `track` (voice/music/ambient/fx, default voice), `offset` (source start seconds), `fadeIn`, `fadeOut` (seconds), `loop` (repeat from offset to source end). Optional `mixer`: `{master:1,tracks:{voice:{volume:1,mute:false,solo:false}}}`. Missing values retain old playback. Audio is bounded by the visual scene duration. Patch accepts audio and mixer.

## Independent subtitles (Studio 1.1)

Optional `subtitles` array: `{id, start, duration, text, language, style?}`. Times are absolute seconds; `subtitleLanguage` selects the rendered language. Style fields: `size` (pixels at 720p), `color`, `outline`, `stroke`, `background`, `position` (top/middle/bottom), `font` (system-ui/serif/monospace), `fade` (seconds). Old shot subtitles migrate to language `und` on import. Cues remain fixed in scene time when shots are reordered. SRT/VTT exchange preserves plain text and timing, not custom styling. Video burns in the selected language. HTML allows language selection. Exchange patches accept `subtitles` and `subtitleLanguage`.
