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
