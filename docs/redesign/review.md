# Portfolio redesign review

## Baseline

`npm ci` and `npm test` passed on the redesign branch before presentation changes. The generated HTML files are `index.html`, `resume.html`, and `404.html`. GitHub Pages serves the first at both `/` and `/index.html`. The two PDFs are served directly at `/musharaf_resume.pdf` and `/cv-musharaf-work.pdf`.

The baseline emits `assets/css/style.css`, `assets/js/app.js`, the Bootstrap CSS, map, and script, and the favicon, portrait, and share assets under `assets/img/`. The build checker lists those legacy assets. The pages do not load Bootstrap. Keep the asset addresses available while loading only the redesigned UI files.

| Content | Inventory |
| --- | --- |
| Introduction | One H1, one role line, three biography paragraphs, portrait, email, and phone |
| Research | Three records, one publication with citation, venue, details, DOI, and link |
| Projects | Four records, four technology lists, no destination URLs |
| Experience | Two dated roles, one highlights list, one summary, two tech stacks, one DevOps entry |
| Education | One degree, institution, location, dates, CGPA, description, and twelve courses |
| Honors and skills | Three awards with descriptions and six skill categories with 38 values |
| Supporting pages | Resume download, PDF preview fallback, 404 return link, and page-specific metadata |

## Layout sketches

| Area | Desktop at about 1440 px | Mobile at about 390 px |
| --- | --- | --- |
| Header | Name, then links in reading order, Resume and Appearance | Name and Menu on one line, with links revealed inline |
| Violet introduction | “Hi, I'm Md. Musharaf Hossain.” and the existing role line occupy the left two-thirds. Resume and Email sit below the role line. The square portrait occupies the right third. | The heading, role, and actions stack above the portrait, followed by the biography and phone link. |
| Biography | The three paragraphs follow the portrait in the reading order and remain visible. The phone action sits alongside the biography. | The three paragraphs and phone action follow the same order in one column. |
| Research | “Role-Based LLM Agents for Automated Software Engineering” occupies the wider left column. “Effect of Smile on Facial Landmark Based Face Recognition” and “TroBot: Trojan Attack Using Chatbot” stack on the right. | All three articles stack in data order. The DOI follows its citation. |
| Projects | Two equal-width cards per row. EasyWork’s description starts “This project aims to create a comprehensive platform for managing projects, tasks, sub-tasks, and milestones.” Handwritten Text Recognition explains converting handwritten images into machine-readable text. The NS3 project describes retransmission ambiguity and EasyShop describes its different customer and operations interfaces. | The same project articles stack, each showing title, description, and technologies. |
| Credentials and contact | Dated work rows, then Education beside Honors & Awards, grouped Skills, and the contact footer | Work, Education, Honors & Awards, Skills, and contact stack in that order |
| Resume | Shared header, violet Resume heading with PDF download and direct link, then the optional preview and footer | Same reading order with wrapping actions and a direct PDF link above the preview |
| 404 | Shared header, violet panel with 404, “Page not found.” and the home link, then the footer | Same order with a full-size home action |

The existing base layout owns metadata and the shared shell. The index and seven section includes own the homepage reading order. The two standalone templates own Resume and 404. The portrait source is the existing square `profile.jpg`. Space Grotesk and Geist use the SIL Open Font License. The light palette pairs a white introduction foreground with `#412583` and the dark palette pairs `#F4F0FC` with `#352157`. The lime focus color is used on both violet backgrounds, with violet focus on light surfaces.

## Content and routes

- Compared each rendered collection with its source records and checked the biography, publication details, email, phone, and footer. The fixture build covered a single research record, a single project, long unbroken titles, and missing publication, summary, highlights, and DevOps fields. The project destination was supplied to the fixture renderer to exercise the outbound action. The unchanged content schema has no project URL field.
- Verified `/`, `/index.html`, `/resume.html`, `/404.html`, both PDF URLs, and the homepage fragments. A nested missing path returned HTTP 404 with a working home link. Both served PDFs matched their source files byte for byte. The Resume preview requested the PDF after keyboard activation. A direct link worked with the viewer unavailable and with JavaScript disabled.
- `npm ci`, `npm test`, and `git diff --check main...HEAD` passed. The diff against `main` confirmed byte-for-byte preservation of the data, schema, PDFs, and GitHub Pages workflow. The generated build check covers internal files, fragments, canonical and share URLs, and the 404 indexing directive.
- The share image uses the existing portrait, the self-hosted fonts, and the violet palette at 1200 × 630. The share image address is unchanged.

## Browser and accessibility verification

- Checked the homepage, Resume, and 404 at 320, 390, 768, 1024, and 1440 CSS px in Chromium 158, Playwright Firefox 159, and Playwright WebKit 27.2. Both themes reflowed without horizontal overflow. Text at 200% reflowed on all three pages in Firefox with a 32 px default text size and in Chromium with a 200% root text-size setting.
- Exercised keyboard order, focus outlines, the skip link, Escape and focus return, storage errors, System and explicit appearance settings, reduced motion, and no-JavaScript navigation. WebKit on Windows used direct focus for keyboard activation because its sequential Tab path skipped links. Native Safari remains pending.
- Verified the main landmark, headings, navigation, and contact landmark in Chromium's accessibility tree. Live screen-reader testing remains pending. Axe 4.14.1 reported zero violations across 12 scans covering the three pages at 390 and 1440 px in both themes. Manual contrast calculation for the decorative arrows flagged by axe gave at least 8.55:1. The tested focus rings measured at least 8.6:1 and standalone control borders at least 3.6:1. Primary controls measured at least 44 × 44 CSS px.
- Captured full-page screenshots of the homepage, Resume, and 404 in both themes at 390 and 1440 CSS px. The screenshot filenames are `{home,cv,404}-{390,1440}-{light,dark}.png`.

## Cold mobile performance

Ran Lighthouse 13.8.0 in headless Chrome 158 against the generated files served locally with gzip for HTML, CSS, JavaScript, and SVG. Each run started cold. The simulated mobile profile used a 412 × 823 CSS px viewport, a 1.75 device pixel ratio, 150 ms round-trip latency, 1638.4 Kbps throughput, and 4× CPU slowdown.

| Run | LCP | CLS | Total transfer |
| --- | ---: | ---: | ---: |
| 1 | 1.418 s | 0 | 118.5 KiB |
| 2 | 1.433 s | 0.00009 | 118.5 KiB |
| 3 | 1.437 s | 0 | 118.5 KiB |
| Median | **1.433 s** | **0** | **118.5 KiB** |

The homepage requested the 640 px portrait, 50.5 KiB of WOFF2 font payload, and 0.83 KiB of gzipped JavaScript payload. All three transfer figures were within their budgets. INP remains pending field data for the redesigned site.
