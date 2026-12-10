# First visual implementation
Design concept: stillness within movement. Separate desktop and portrait compositions, Carbon / Warm Ivory / Acid Chartreuse, supported by Midwood blue, red and copper. The main claim is “AWARD-WINNING BARBERSHOP”; the reference supplied by the designer shows a Charlotte’s Best 2026 winner badge. The hero uses the third landscape and first portrait concept images supplied by the designer. They are generated artistic interpretations, not photographs of the shop. Do not represent them as documentary photographs.

## Asset placement
Place the designer-supplied optimized files at:
- public/images/midwood/hero/desktop.webp (1536 × 864)
- public/images/midwood/hero/mobile.webp (864 × 1536)

The GitHub text connector cannot directly transfer conversation image binaries. The artwork is supplied separately. If neither file exists at build/render time, the hero uses a dark editorial fallback rather than displaying inherited imagery or a broken image. Restart the dev server or rebuild after adding the assets.

## Scope
Homepage, global header/footer, award rail, initial About/Services/Barbers/Visit layout, reduced-motion support and responsive art direction. The wordmark is temporary typography; it is not a reproduction of the official logo. Legacy secondary routes temporarily redirect to the corresponding homepage sections; their source and assets remain for careful migration. No deployment, indexing or public launch. Verify responsive rendering and production build after integrating assets; replace section placeholders with fully researched content.
