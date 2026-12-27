# IT Digital Portfolio

A responsive, zero-dependency digital portfolio website built for the **IT Industry Online Identity & Digital Portfolio** final course output and ready to deploy on **GitHub Pages**.

## Sections Included

1. **Professional Profile Picture** (`assets/profile.jpg` — un-mirrored and optimized from your headshot)
2. **Personal Introduction**
3. **Career Objective**
4. **Educational Background** (Panpacific University + editable Senior High School entry)
5. **Technical Skills** (Programming & Web, Networking & Systems, Database Management, Multimedia & Productivity)
6. **Projects & Accomplishments** (filterable by category)
7. **Certificates & Trainings** (interactive lightbox preview + drop-in folder `assets/certificates/`)
8. **Work Experience & Involvement**
9. **Contact Information** (one-click email copy + contact form opening a `mailto:` draft)
10. **Professional Links** (GitHub, LinkedIn, JobStreet Philippines, Resume / Google Sites)

## How to Customize

Search `index.html` for `EDIT HERE` to replace placeholders with your real details and links:

- Your full name, headline, and personal introduction
- Career objective and target IT position
- Education dates, honors, and Senior High School details
- Real skills, proficiency bars, projects, and repo/demo links
- Work experience, internships, or campus org involvement
- Professional email, phone (optional), location, and profile links

### Adding Certificates

1. Place your certificate images (e.g., `cert-1.jpg`, `cert-2.jpg`) inside `assets/certificates/`.
2. Update the matching `.cert-card` in `index.html` by setting `data-cert-img="assets/certificates/cert-1.jpg"` and replacing `.cert-frame-mock` with:
   ```html
   <img src="assets/certificates/cert-1.jpg" alt="Certificate title" />
   ```

## Deploy to GitHub Pages

1. Push all files in this folder to a GitHub repository (e.g., `my-portfolio` or `<username>.github.io`).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
4. Your live site will appear at `https://<username>.github.io/<repo-name>/`.
