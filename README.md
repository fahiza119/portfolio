# Portfolio
Needs Node 20.19+ or 22.12+.
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview

## Add your files
- Resume: public/resume/Ayishathul_Fahiza_Full_Stack_Developer_Resume.pdf
- Screenshots (about 1600x1000): public/projects/mediqueue.webp, cookbook.webp, campusconnect.webp, bookease.webp
- LinkedIn: set `linkedin` in src/data/content.js

## Deploy to Vercel
Push to GitHub, then in Vercel: Add New > Project > import the repo. Preset Vite, build `npm run build`, output `dist`.

## Structure
src/data/content.js (details, projects, skills, journey), src/App.jsx (components and sections),
src/index.css (design system), public/ (resume, screenshots)
