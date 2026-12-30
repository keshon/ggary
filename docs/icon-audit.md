# Icon optics and GEKTOR follow-up

Run `node scripts/audit-icons.mjs http://127.0.0.1:5188/ggary/` with the docs server running. Set CHROME_CHANNEL=chrome to use installed Chrome. Without a URL only the SVG pass runs. The script writes gg-icons.png, gg-icons.json and per-framework page measurements to the OS temp directory.

## Glyph review

89 built-in drawings, rendered at 12, 16 and 20 CSS pixels. The 128px raster is a measurement reference. Ink is integrated alpha divided by canvas area. It helps compare related shapes, but a minus sign, a globe and a spinner should not cover equal areas.

| Glyph | Before | After | Change |
| --- | ---: | ---: | --- |
| close | 33.0% | 21.5% | Shared 16-unit canvas, 1.9-unit stroke |
| calendar | 36.2% | 31.2% | Lighter outline and dividers |
| file | 30.0% | 26.0% | Lighter fold and outline |
| columns | 36.6% | 33.3% | More separation inside the frame |
| globe | 39.5% | 36.3% | Lighter intersections |
| grid | 38.2% | 34.6% | More separation between cells |
| image | 38.3% | 34.8% | Lighter interior detail |
| minus | 6.4% | 7.1% | Match horizontal span of plus |

## Coverage

116 routes per framework in Chromium. Measured rendered data-icon boxes in main. No missing masks or rectangular boxes on the second pass. Larger Result and Spinner illustrations are intentional. The Nav disclosure is now square. Compared open Preferences and Toast separately because portal placement and render order differed. Matched close icons at 14px, status at 18px and select arrows at 14px. Rechecked DataGrid filters separately after aligning removal icons with Chip and Combobox at 12px.

## Earlier GEKTOR findings

| Scenario | Evidence |
| --- | --- |
| Review patch after 36 messages | Replayed. Patch top moved from -436px to 48px, under the header. |
| Gradient covering approval actions | Shortened and intercepts pointer events. Repeat hit testing whenever dock geometry changes. |
| Five-line draft in 667 × 320 window | Replayed. Selected 36px option fits inside 40px viewport. |
| Long archive title | Return action uses a fixed caption. Session name remains in the title attribute. |
| Escape from rename | Focus returned to the originating action. |
| Workflows | Disabled preview entry. No workflow screen or backend validation. |
| Narrow inspector | Drawer at 1200px, code scrolls horizontally. |
| Composer controls and sidebar | External toolbar and shared icon-only size. At 320px the close target remains 28px square with a 14px glyph box. |

This is a geometry and visual review of built-in assets and rendered examples. It does not enumerate every interactive state, custom icon, hand-authored inline SVG or browser rasterizer.
