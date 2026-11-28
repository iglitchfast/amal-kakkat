# Amal Kakkat — Portfolio

Plain HTML + CSS + JS. No build step, no npm. Open `index.html` (or run `python3 -m http.server` in this folder and visit http://localhost:8000).

```
index.html            page skeleton. One commented block per section
css/                  styles, one file per section (ORDER MATTERS, see index.html)
data/profile.js       your name, role, ID card, About book, tags, Connect links
data/projects.js      all projects (the 3D ring + details drawer)
js/                   behaviour, one file per section
assets/               photo.jpg, Amal-Kakkat-Resume.pdf, projects/*.jpg
tools/bundle.py       optional: inline everything into dist/portfolio.html
```

## Where to change things
| I want to change...                       | Edit                                                                 |
|-------------------------------------------|----------------------------------------------------------------------|
| Name, role, ID card chips, About book text | `data/profile.js` (`name`, `role`, `chips`, `aboutBook`, `pageNow`)  |
| ID card photo                              | replace `assets/photo.jpg` (or change `photo:` in `data/profile.js`) |
| Resume                                     | replace `assets/Amal-Kakkat-Resume.pdf` (keep the filename)          |
| Floating tags, pills, accordion, links     | `data/profile.js` (`terms`, `pills`, `acc`, `links`)                 |
| Portal links (GitHub / LinkedIn / Email)   | the three `<a class="po">` in `index.html`                           |
| GitHub button in Connect                   | `id="ghb"` link in `index.html`                                      |
| Colours / fonts                            | `css/base.css` (`:root` variables)                                   |
| Ring size / spacing                        | `js/project-ring.js` (last line: `cw`, `gap`, `dy`, `st`)            |

## Add a project
1. Save a screenshot as `assets/projects/15-my-project.jpg` (16:9 looks best, about 960×540).
2. In `data/projects.js`, copy any block inside `PROJECTS`, paste it where you want it to appear, and edit the fields.
3. Done. The ring, counter and drawer update by themselves. No image yet? Use `image: ""` for a numbered placeholder.

## Add a section
1. **HTML**: in `index.html`, add a block between two existing sections:
   ```html
   <!-- ===== SECTION: SKILLS ===== -->
   <section id="skills" class="light" data-cur="fill|SKILLS|#8b5cf6">
     <h2 class="rz">Skills</h2>
   </section>
   ```
   `class="light"` = light background. `data-cur="fill|LABEL|#colour"` sets the custom cursor label. Add class `rz` to anything that should fade in on scroll.
2. **CSS**: create `css/skills.css` and add `<link rel="stylesheet" href="css/skills.css">` just **before** `late-overrides.css`.
3. **JS** (optional): create `js/skills.js` and add its `<script>` just **before** `js/zz-frame-loop.js`. For per-frame animation use `PF.onFrame(t=>{ ... })`.
4. Keep section ids unique. To remove a section, delete its block, its `<link>` and its `<script>`.

## Notes
- `css/extras.css` loads first on purpose (small rules that used to live in the page head). Later files override it.
- Fonts and Lenis (smooth scroll) load from CDNs, so you need internet the first time.
- Deploy: drag this folder onto Netlify/Vercel/GitHub Pages as-is.
- Single file: `python3 tools/bundle.py` writes `dist/portfolio.html` with everything inlined.
