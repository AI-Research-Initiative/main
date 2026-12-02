# AI and Society Research Initiative (AISRI) — Website

**Project Title:** Understanding the Impact of Artificial Intelligence on Human Life and Work  
**Architecture:** Zero-dependency, modular static website (HTML5 + CSS3 + modular JavaScript) ready for academic hosting.

---

## 1. Directory Structure

```text
aisri-website/
├── index.html                          # Homepage (overview, 6 sub-projects, methodology, team, contact)
├── about.html                          # About the Research (AISRI umbrella identity & mandate)
├── methodology.html                    # Multi-cohort methodology & ethics/minor-consent protocol
├── team.html                           # Research Team & interdisciplinary governance
├── publications.html                   # Publications, working papers, policy briefs, datasets, updates
├── contact.html                        # Contact details & inquiry draft builder
├── robots.txt                          # Search engine crawl rules
├── sitemap.xml                         # XML sitemap (update domain before publishing)
├── README.md                           # Maintenance & deployment instructions
├── assets/
│   ├── css/
│   │   └── styles.css                  # Shared Google-inspired academic design system
│   └── js/
│       ├── survey-config.js            # Central Google Form links & active status toggles
│       ├── data.js                     # Sub-projects, themes, FAQs, team, and publications data
│       └── components.js               # Reusable header, footer, cards, modal, and filter logic
└── subprojects/
    ├── students.html                   # Sub-Project 1: AI and Students
    ├── school-teachers.html            # Sub-Project 2: AI and School Teachers
    ├── university-professors.html      # Sub-Project 3: AI and University Professors
    ├── coders.html                     # Sub-Project 4: AI and Coders / Software Developers
    ├── entrepreneurs.html              # Sub-Project 5: AI and Entrepreneurs
    └── working-professionals.html      # Sub-Project 6: AI and Working Professionals
```

---

## 2. Configuring Google Form Survey Links

All six survey links are managed in a single file: `assets/js/survey-config.js`.

By default, every survey has `isActive: false` and `googleFormUrl: ""` so no placeholder links are presented as live. When a cohort's Google Form is ready:

1. Open `assets/js/survey-config.js`.
2. Paste the public Google Form URL into `googleFormUrl` and set `isActive: true`:

```js
students: {
  isActive: true,
  googleFormUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform",
  estimatedTime: "8–10 minutes",
  requiresGuardianNote: true,
  statusLabel: "Survey Open"
}
```

3. Save the file. The homepage card badge, sub-project sidebar, and informed-consent modal will automatically update.

---

## 3. Updating Team, Publications, and Sub-Project Content

Edit `assets/js/data.js`:
- **Contact emails:** Update `initiative.contactEmail` and `initiative.ethicsEmail`.
- **Team members:** Replace the template entries in `team` with actual faculty/researcher names, titles, and affiliations.
- **Publications & findings:** Add new working papers, Wave 1 reports, policy briefs, or de-identified dataset links to `publications`.
- **Sub-projects:** Each of the six objects in `subprojects` controls its dedicated sub-project page (`introduction`, `objectives`, `eligibility`, `themes`, `researchQuestions`, `faqs`, `privacyStatement`).

Before going live, also replace `https://example.org/` in `sitemap.xml` and `robots.txt` with your actual domain.

---

## 4. Local Preview

Run a local static server from inside `aisri-website/`:

```bash
cd aisri-website
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## 5. Deployment & Publishing Options

Because this site uses pure static HTML, CSS, and JavaScript with relative paths, you can deploy it on any static host at zero cost:

### Option A: GitHub Pages
1. Push the contents of `aisri-website/` to a GitHub repository.
2. Go to **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

### Option B: Netlify (Drag-and-Drop or Git)
1. Log in to Netlify and choose **Add new site → Deploy manually**.
2. Drag and drop the `aisri-website/` folder (or connect your Git repository with no build command and publish directory `.`).

### Option C: Cloudflare Pages / Vercel
1. Connect your repository (or upload `aisri-website/`).
2. Leave the **Build command** empty and set the **Output directory** to `/` (or `aisri-website`).

### Option D: University Web Server (Apache / Nginx)
Upload the contents of `aisri-website/` via SFTP/SCP to your department's public web root (e.g., `/var/www/html/aisri/`). All internal links use relative paths, so hosting inside a subfolder works out of the box.
