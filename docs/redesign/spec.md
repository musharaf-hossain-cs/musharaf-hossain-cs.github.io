# Portfolio Redesign Specification

Build a new portfolio around the existing research, engineering work, and academic record. The homepage should answer three questions quickly. Who is Musharaf? What has he built or researched? How can a visitor read his CV or reach him?

The visual direction is **Modular Research Portfolio**. Use a bold sans-serif identity, a full-width violet introduction, and a responsive grid that gives research, projects, and credentials layouts suited to their content. Design the page shell, sections, interactions, and supporting pages together as one new system.

## Design research

| Reference | Decision for this portfolio |
| --- | --- |
| [Webflow’s 2026 design review](https://webflow.com/blog/web-design-trends-2026) describes distinctive visual systems as a response to increasingly similar websites. | Use one recognizable color treatment and a consistent grid across the hero, CV page, and 404. |
| [Landdding’s 2026 curated landing page report](https://landdding.com/state-of-landing-pages-2026) observes stronger display typography in its curated sample. | Let a large typographic introduction establish the identity and reserve compact type for metadata. |
| [Geoffrey Litt’s research and engineering portfolio](https://www.geoffreylitt.com/) groups work by subject and gives readers direct access to projects and writing. | Give research and engineering projects distinct sections near the top, with actual publication and project links wherever the data provides them. |
| [Nielsen Norman Group on visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) explains how size and contrast direct attention. | Use the strongest size and contrast for the introduction, followed by work titles, then context and metadata. |

An all-list layout would scan well but offer little visual separation between papers and software. A motion-led showcase would spend the first screen on interaction and depend on media most entries do not have. The modular direction gives text-heavy work a strong visual identity using the existing portrait and real content.

## Content and compatibility

- Keep [portfolio.json](../../src/_data/portfolio.json), its schema, and both PDF files byte-for-byte unchanged. Keep all factual copy, section records, descriptions, publication fields, contacts, and existing link destinations available. New interface labels may describe navigation and controls.
- Keep the templates data-driven. Preserve the order of records within each data array. Render supported optional fields when present. Presentation hints such as `contextAlignRight` can stay in the source data without controlling the new layout.
- Preserve `/`, `/index.html`, `/resume.html`, `/404.html`, `/musharaf_resume.pdf`, and `/cv-musharaf-work.pdf`. Keep the home fragments `#top`, `#research`, `#education`, `#experience`, `#projects`, `#skills`, and `#awards` addressable.
- Keep Eleventy and Nunjucks as the rendering stack and the existing GitHub Pages deployment from `main`. Keep canonical URLs, descriptive page metadata, social previews, and the 404 page’s indexing directive. Any redesigned share image should use the existing share URL with metadata describing the new asset.

## Page structure

| Area | Content and layout |
| --- | --- |
| Header | Put the name, section links, CV, and appearance control in a compact header. Use a labeled inline menu on narrow screens. Keep email reachable through the introduction or footer. |
| Introduction | Use the existing heading as the H1 and the existing role line immediately below. Put CV and email actions beside the introduction before the longer biography. Use the existing portrait in a separate grid cell with a fixed aspect ratio. Display all biography paragraphs and retain the phone link. |
| Research | Give the first research record a full-width row on wide screens, with its title and context beside its description. Arrange the other entries in two columns with cards sized to their content. Each entry keeps its title, context, description, and any publication citation or supplied link. On mobile, read all entries in a single column in source order. |
| Projects | Use a two-column grid on wide screens with titles, full descriptions, and technology lists. Use a single column on mobile. Show an outbound action when an actual destination exists. Cards without a destination are static articles. |
| Experience | Use dated rows with the role, employer, and location first. Place the description or highlights beside them on wide screens. Keep technology and DevOps information attached to the correct role. |
| Education and awards | Give each its own heading and fragment. Use adjacent columns where content fits. Keep degree details, courses, and award descriptions readable in source order. |
| Skills | Use compact groups by category. Let individual skills wrap and render them as text, without proficiency estimates. |
| Footer | Put direct contact and CV access in the final band with the existing footer copy. |
| Resume | Use the same header, type, and theme. Keep the PDF download visible before any preview. Offer a direct accessible PDF link when the browser cannot embed the file. Avoid loading a PDF until the visitor requests the preview. |
| 404 | Use the same visual system, the existing error message, and a prominent link home. Support navigation with keyboard and without JavaScript. |

The home reading order is introduction, research, projects, experience, education, awards, skills, and contact. Keep the visual, DOM, focus, and navigation orders aligned. The grid should work with different record counts, missing optional fields, and long titles. Avoid truncating details, fixed card heights, and content revealed only on hover.

## Visual system

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#F8F7FD` | `#151021` |
| Surface | `#FFFFFF` | `#20182E` |
| Tinted surface | `#EEE9FF` | `#2D2145` |
| Body text | `#201735` | `#F4F0FC` |
| Secondary text | `#554B68` | `#C4B9D6` |
| Links and accent | `#5230AB` | `#C9B5FF` |
| Introduction background | `#412583` | `#352157` |
| Introduction text | `#FFFFFF` | `#F4F0FC` |
| Focus outline | `#4E2797` on light surfaces, `#DCFF86` on violet | `#DCFF86` |

- Use [Space Grotesk](https://github.com/floriankarsten/space-grotesk) for headings and [Geist Sans](https://vercel.com/font) for body text, controls, and metadata. Self-host the fonts with their license files and supply system fallbacks. Set the H1 to scale from roughly `2.5rem` to `5.5rem`. Use body text of at least `1rem` with approximately `1.6` line height and keep long prose near `65ch`.
- Use an 8 px spacing rhythm, 16 to 32 px page gutters, and a content width of at most 1200 px. At about 1024 px and above, use a 12-column grid. At 768 to 1023 px, use two columns only where content fits. Below 768 px, stack modules in reading order. Validate reflow at 320 CSS px.
- Use flat fills, restrained borders, and modest corner radii. Keep the photograph natural and use limited CSS geometry for decoration. Publications and projects can be text-first. Use meaningful link labels and show visible hover, focus, active, and visited states where appropriate.
- Default to the device’s appearance and let visitors select System, Light, or Dark. Persist the explicit setting when storage is available. With JavaScript disabled, theme follows CSS media preferences and navigation and content remain available.

## Acceptance criteria

- All existing content and paths in the compatibility section survive. Check every collection against its source and verify both direct PDF URLs, both contact actions, and links to home sections from the CV page.
- The entire site targets WCAG 2.2 AA. Check semantics, headings, skip link, keyboard navigation, focus visibility and occlusion, accessible menu and theme controls, and text and control contrast in both themes. Use at least 44 × 44 CSS px for primary standalone controls as a project target. Support 200% text zoom, 320 CSS px reflow, reduced motion, and use without a pointer. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Keep the cold mobile homepage’s initial compressed transfer at or below 350 KiB, including fonts and portrait. Keep fonts at or below 120 KiB combined and JavaScript at or below 15 KiB compressed. Record any budget exception for review. Serve a sized responsive portrait and reserve space for it.
- Aim for LCP at or below 2.5 seconds and CLS at or below 0.1 in a repeatable mobile lab check. Check INP against 200 ms when field data is available. Field thresholds apply at the 75th percentile, so report lab and field observations separately. [Web Vitals](https://web.dev/articles/vitals)
- Screenshots at mobile and desktop sizes show the new visual system on the homepage, CV, and 404. Dark mode, empty optional fields, and long text remain usable. The [implementation plan](plan.md) describes the checks before release.
