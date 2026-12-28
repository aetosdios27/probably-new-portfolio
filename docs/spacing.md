# Internal spacing rules

Use an 8px base rhythm for page layout. Shared tokens in `src/app/globals.css` cover 8, 16, 24, 32, 48, 64, 72, 80, and 96px. Token suffixes count 8px units, so `--space-3` means 24px. Reserve 4px increments for compact UI and optical adjustments; do not round image dimensions, type sizes, or line heights onto the spacing scale.

Choose gaps by relationship, not available screen area:

- 8px: tightly associated labels and metadata.
- 16px: consecutive paragraphs in one thought.
- 24px: transitions within a content group, including a prose invitation.
- 32px: a small visual introduction followed by text.
- 48–64px: separation between distinct content groups.
- 72–96px: independent sections or page-edge breathing room.

About is one connected personal introduction, not several sections. The homepage uses 24px from the top cap to the portrait, 32px from portrait to greeting, 24px from greeting to prose, no extra paragraph gap between the introduction and university context, and 24px before the Playground invitation. Those two sentences form one continuous thought; keep their normal line height. Mobile uses the same 24px clearance below the top cap and 24px from portrait to greeting. Align the portrait and all prose to the same left edge. Let copy wrap naturally within a readable measure inside the shared site container.

Center the entire About composition as one column: `width: 100%; max-width: 620px; margin-inline: auto`. Keep text left-aligned within that column. Do not attach a narrower prose column to the shared container's left edge; that creates unequal outer margins. Check equal column margins at wide, tablet, and mobile widths, allowing subpixel rounding.

The personal About composition is now the homepage at `/`; `/about` redirects there. Keep its existing geometry. It now ends with the shared `SiteFooter` (a single status strip; contact links live only in the dock) after one more `SectionBreak`; the footer sits 24px above the closing cap, supplied by the frame's `:nth-last-child(2)` rule, so it adds no padding of its own. Work has been removed. The two-item Playground index lives at `/playground`, using the existing reading-page measure, compact index styles, and a 24px gap after its heading.

Homepage sections share one 620px centered column. Selected Work and Open source retain their 24px row rhythm, 16px heading-to-list spacing, and existing typography. Section components own no horizontal borders or exterior shading.

All three boundaries use the same SectionBreak: 44px hatched band spanning the content column and its rails with unchanged 24px clearance on either side (92px total section transition). Internal bands have dashed top and bottom lines. Two additional SectionBreak end caps mirror each other: top has only a bottom line; bottom has only a top line. Bands stop at the rails so the backdrop in the gutters (the koi pond, the gutter dither) runs unbroken from top to bottom and the column reads as a sheet laid over it. Two continuous vertical rails span the complete main region at z-index 2, above the band layer at z-index 0. Mobile rail gutters shrink from 32px to 16px. Construction tokens live together in src/components/construction.module.css; body inline-size containment excludes the scrollbar from full-width decoration.

The live GitHub activity heading and graph align directly to the shared content column's left edge; do not center an intrinsic-width calendar wrapper inside that column. Keep 16px between the heading and calendar and preserve one keyboard-focusable horizontal scroll region on mobile. The top cap is followed by 24px of clearance, matching the shared band-clearance token on desktop and mobile. The final section supplies 24px of bottom padding from the same band-clearance token, mirroring the top cap-to-avatar gap. The closing cap has no automatic top margin and remains the final element. The graph uses 53 equal week columns with a 2px gap and square cells; its minimum width is derived from an 8px cell minimum. Month labels use the same column indices and the caption remains at the content left edge.

Keep whitespace outside the composition generous while preserving proximity within it. Avoid viewport-relative gaps inside the biography, artificial minimum heights on individual content blocks, and stacked bottom padding plus footer margins. Never add filler to occupy leftover space.

Page framing is separate from content spacing. The shared `.page-shell` must fill at least the visible viewport, with a flexible main region and a footer that stays at the bottom on short pages. On longer pages, the footer follows the complete content in normal document flow. Its existing margin supplies a minimum separation from the prose; the shell absorbs additional available space. Do not use fixed positioning, hard-coded footer offsets, or expanded paragraph gaps to achieve this.

A benchmark row is a pair of two-line blocks: label over its conditions on the left, result over the rival’s score on the right, 20px lines, 8px above and below, a hairline between rows. It keeps both columns on mobile, so each line must fit beside its opposite at 375px.

## Research grounding

- [NN/g: Proximity Principle in Visual Design](https://www.nngroup.com/articles/gestalt-proximity/): closer elements read as a group; larger whitespace separates groups. This informs the relationship between paragraph and section gaps, not their exact numeric values.
- [MDN: Sticky footers](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Sticky_footers): fill the viewport on short pages while letting longer content push the footer down. The shared shell uses the documented flex-column pattern.
- [Emil Kowalski: Train Your Judgement](https://emilkowal.ski/ui/train-your-judgement): name visible problems and compare alternatives rather than accepting code that merely works. This article concerns motion; it is a review discipline reference, not authority for our spacing values.

Apply these rules to new or revised spacing. Preserve existing components outside the requested scope instead of mechanically replacing every numeric value. Verify desktop and mobile, including wrapping, page edges, footer separation, keyboard focus, and anchor navigation. Check short and long pages: a passing short-page check requires the footer bottom to align with the viewport bottom, with no empty canvas beneath it; a passing long-page check requires no overlap or content clipping.
