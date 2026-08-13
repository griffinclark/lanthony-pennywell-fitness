# Design QA

**Source visual truth**

- Homepage desktop: `/Users/griffin/Documents/Codex/2026-08-12/on/work/source-capture/jeffnippard-desktop-top.png`
- Homepage mobile: `/Users/griffin/Documents/Codex/2026-08-12/on/work/source-capture/jeffnippard-mobile-home-top.png`
- Contact desktop: `/Users/griffin/Documents/Codex/2026-08-12/on/work/source-capture/jeffnippard-contact-desktop-viewport.png`

**Rendered implementation**

- Desktop: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/implementation-desktop-top.png`
- Desktop contact: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/implementation-desktop-contact.png`
- Mobile: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/implementation-mobile-top.png`
- Mobile contact: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/implementation-mobile-contact.png`

**Comparison evidence**

- Desktop full-view comparison: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/qa-comparison-desktop.png`
- Mobile full-view comparison: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/qa-comparison-mobile.png`
- Contact focused comparison: `/Users/griffin/Documents/GitHub/lanthony-pennywell-fitness/qa-comparison-contact.png`

## Capture normalization

- Desktop source and implementation hero captures: 1440 × 1000 pixels at a 1440 × 1000 CSS viewport, device scale factor 1.
- Mobile source and implementation hero captures: 390 × 844 pixels at a 390 × 844 CSS viewport, device scale factor 1.
- Contact source and implementation focused captures: 1440 × 1000 pixels at a 1440 × 1000 CSS viewport, device scale factor 1.
- State: homepage at initial load; mobile menu closed for primary comparison; contact section aligned to the top of the viewport for focused inspection.
- Full-page stitched screenshots were not used for judgment because the browser's stitched capture repeated fixed-position content. Same-viewport captures were used instead.

## Findings

No actionable P0, P1, or P2 differences remain.

- Fonts and typography: the implementation uses local Cormorant Garamond for display copy, Manrope for body copy, and IBM Plex Mono for labels. This preserves the source's serif/sans/mono hierarchy while keeping the brand original.
- Spacing and layout rhythm: the dark full-bleed hero, compact floating nav, bottom-left conversion copy, gray content canvas, ruled feature rows, two-column testimonials, and split contact form match the source's major proportions. Mobile collapses cleanly without horizontal overflow.
- Colors and visual tokens: the near-black, warm gray, cream, translucent-black navigation, fine borders, and restrained white text closely match the captured source palette.
- Image quality and asset fidelity: all visible photography is original generated raster artwork sized and cropped for its actual slot. The hero is sharp at desktop and mobile sizes; testimonial images remain sharp in portrait crops. No source brand assets are hotlinked.
- Copy and content: all brand and conversion copy is original to Lanthony Pennywell. The source's store and product content was intentionally omitted to honor the requested KISS scope.
- Interaction and accessibility: desktop anchors, mobile menu open/close state, mobile contact navigation, native required-field validation, visible focus treatment, reduced-motion behavior, labels, alt text, and skip link were checked. No console errors or warnings were present.

## Intentional differences

- The source's product carousel, ecommerce cards, nutrition promotion, FAQ accordion, counters, and newsletter were excluded because the brief calls for only a splash page, testimonials, and contact.
- The mobile menu uses a readable `Menu`/`Close` label instead of unlabeled icon-only controls.
- Testimonial copy is visibly marked as sample material until verified client feedback is available.
- The contact form opens a pre-filled email draft rather than sending data automatically, keeping the site static and avoiding an unconfigured backend.

## Comparison history

- Initial comparison: no P0/P1/P2 findings. The first rendered pass already preserved the source's hierarchy, palette, hero composition, section rhythm, testimonial treatment, and contact-form anatomy at both target viewports.
- No visual fixes were required after comparison, so no post-fix iteration was necessary.

## Follow-up polish

- P3: replace the temporary Mr. Potato Head photography with Lanthony's real photo shoot when available.
- P3: replace sample testimonial text with verified client feedback before promotion.
- P3: confirm the final inbox address or connect a form service if automatic delivery is preferred.

final result: passed
