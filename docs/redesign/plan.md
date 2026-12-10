# Portfolio Redesign Implementation Plan

Implement the [portfolio redesign specification](spec.md) on `release/DESIGN-002-portfolio-redesign`, created from `main` at `ca13008`. Each phase should leave the branch buildable and end with a reviewable commit. Use English for interface text, consistent with the existing portfolio.

## 1. Prepare the content and layout review

- [x] Run `npm ci` and `npm test`. Record the current public paths, expected output files, and data-backed content inventory before replacing the presentation. Use this inventory to check compatibility during implementation.
- [x] Sketch the new home layout at approximately 390 px and 1440 px using the actual introduction, research titles, and project descriptions. Include an example of the CV and 404 shell. Review the intended reading order, actions, and color pairings before building all sections.
- [x] Map the new components to the existing Nunjucks templates and locate output checks tied to legacy assets. Check asset provenance and font licenses before importing files.

**Ready for phase 2 when** the layout accounts for every content group and both mobile and desktop sketches establish the same reading and focus order.

## 2. Build the new shell and visual system

- [x] Replace the presentation in `src/_includes/layouts/base.njk`, the navigation and footer components, and the CSS. Add the typography, spacing, grid, color, and focus tokens defined in the spec. Preserve page-specific metadata and wrap all primary page content, including the homepage introduction, in the main landmark.
- [x] Implement a compact responsive navigation and a small theme controller. Give the mobile menu an explicit accessible name and state, make Escape close it and return focus to its control, and keep links usable without JavaScript. Keep storage failures isolated from the rest of the interface.
- [x] Add local font files, fallbacks, and the responsive portrait variants. Keep the original portrait address intact because it is referenced by the content data. Load only the JavaScript and CSS the new UI uses.

**Ready for phase 3 when** the shell works on the homepage, CV, and 404 in both themes and passes keyboard checks with JavaScript enabled and disabled.

## 3. Rebuild the homepage from the existing data

- [x] Update `src/index.njk` and its section templates in reading order. Start with the introduction and action links, then implement research and projects. Finish with experience, education, awards, skills, and contact.
- [x] Put publication and project details in the initial HTML. Render both experience variants and all optional details without empty UI. Keep research descriptions and citations readable on narrow screens.
- [x] Check the data-to-page mapping against every current entry. Use temporary fixtures during development for missing optional fields, long titles, and different item counts. Keep the committed content source intact.

**Ready for phase 4 when** all existing records are readable and the responsive layouts work with the full content and the fixture variations.

## 4. Complete the CV and 404 pages and generated site checks

- [x] Rebuild `src/resume.njk` and `src/404.njk` with the new components. Preserve CV download access on desktop and mobile. Verify the direct PDF link when previews are unavailable.
- [x] Update the social preview to match the visual system and verify generated metadata. Preserve routed files and public asset URLs that the data or public pages reference.
- [x] Update `scripts/check-build.mjs` as needed when asset references change. Check generated anchor IDs and linked files so a layout refactor cannot silently break existing section URLs. Validate internal links at the local server root as used by GitHub Pages.

**Ready for phase 5 when** `npm test` passes and the home, CV, 404, and PDF URLs behave as specified.

## 5. Verify and prepare for release

- [x] Before the final review, run the repository build and compare the proposed diff with `main`. Confirm that the JSON, schema, PDFs, and Pages workflow are untouched.

  ```sh
  npm ci
  npm test
  git diff --check main...HEAD
  git diff --exit-code main...HEAD -- src/_data/portfolio.json schema/portfolio.schema.json src/documents .github/workflows/pages.yml
  ```

- [ ] Use `npm run serve` for manual review. Inspect 320, 390, 768, 1024, and 1440 CSS px widths, keyboard and screen reader navigation, 200% text zoom, reduced motion, both themes, mobile PDF fallback, and no-JavaScript navigation. Check representative Chromium, Firefox, and Safari environments and record any untested browser. See the [review notes](review.md) for completed checks. Native Safari and live screen-reader testing remain open.
- [x] Capture homepage, CV, and 404 screenshots at mobile and desktop widths. Run an accessibility scan alongside manual checks and three cold mobile Lighthouse runs using the same settings. Record median LCP and CLS, measured transfer size, and the settings used. Record INP only where suitable interaction measurements are available and distinguish them from field data.
- [ ] When release is requested, open or update the PR to `main` with screenshots, compatibility checks, and any exceptions. On merge, verify the push-triggered Pages run, the deployed commit, and live smoke checks for the homepage, CV, and both PDFs. If a production regression requires rollback, revert the redesign on `main` and verify its deploy run.

**Release is ready when** the acceptance checks in the specification pass and the branch has been reviewed. Production verification follows the authorized merge to `main`.
