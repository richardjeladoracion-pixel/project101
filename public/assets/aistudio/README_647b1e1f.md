# YOUR NAME | Personal Portfolio

Responsive personal portfolio built for **CIT 240: Open Source Programming** using plain HTML5, CSS3, and JavaScript (no frameworks).

**Live site:** https://YOUR-USERNAME.github.io/

## Features
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Mobile-first layout with Flexbox, CSS Grid, and media queries
- Mobile menu, smooth scrolling, dark/light theme, and project filter in vanilla JavaScript
- Skills matrix, 3 project cards, open source/capstone section, and contact details

## Project structure
```
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/   (profile.jpg, project1.png, project2.png, project3.png)
```

## Run locally
```bash
git clone https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
cd YOUR-USERNAME.github.io
# open index.html in a browser, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy to GitHub Pages
1. `git init && git add . && git commit -m "feat: initial portfolio build"`
2. Create a public repo named `YOUR-USERNAME.github.io` on GitHub.
3. `git remote add origin <repo-url> && git branch -M main && git push -u origin main`
4. Repo **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, Folder = `/ (root)`, then Save.
5. Wait 1-2 minutes, then open your live URL.

## License
MIT
