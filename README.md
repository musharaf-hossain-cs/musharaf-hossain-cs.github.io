# Md. Musharaf Hossain — Personal Website

A data-driven static portfolio built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages.

## Edit portfolio content

All text and lists live in one file:

```text
src/_data/portfolio.json
```

Edit the relevant array to add, remove, or reorder education, research, experience, projects, skills, or awards. Array order is the order shown on the website.

Examples:

- Add a project by copying one object inside `projects` and changing its values.
- Add a job inside `experience`; use `highlights` for bullet points or `summary` for a paragraph.
- Change contact details, profile image paths, and resume paths inside `site`.
- The `about.paragraphs[].html` fields support only `<strong>` and `<em>` for the formatting already used by the design.

Run `npm run validate` after editing. It checks the JSON structure, supported rich-text tags, and referenced files before deployment.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run serve
```

The local site is available at `http://localhost:8080`. For a production check:

```bash
npm test
```

Generated files are written to `_site/` and are intentionally not committed.

## Project structure

```text
.
├─ .github/workflows/pages.yml      # GitHub Pages build and deployment
├─ schema/portfolio.schema.json     # Editable-content contract
├─ scripts/                         # Content and generated-site checks
├─ src/
│  ├─ _data/portfolio.json          # Edit portfolio text and lists here
│  ├─ _includes/
│  │  ├─ components/                # Shared navigation and footer
│  │  ├─ layouts/                   # Shared HTML shell
│  │  └─ sections/                  # Portfolio section templates
│  ├─ assets/                       # CSS, JavaScript, images, and vendor files
│  ├─ documents/                    # Resume PDFs
│  ├─ index.njk
│  ├─ resume.njk
│  └─ 404.njk
├─ eleventy.config.js
└─ package.json
```

## GitHub Pages

This repository is a GitHub user site (`musharaf-hossain-cs.github.io`), so generated URLs use the site root. The workflow builds and deploys `_site/` whenever `main` is updated.

Before the first workflow deployment, select **Settings → Pages → Build and deployment → Source → GitHub Actions** in the repository settings.

The resume remains publicly available at `/musharaf_resume.pdf`; the secondary work CV remains at `/cv-musharaf-work.pdf`.
