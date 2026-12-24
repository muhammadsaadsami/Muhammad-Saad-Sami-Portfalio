# MSS — Muhammad Saad Sami Portfolio

A responsive, futuristic portfolio built with React, Vite, Three.js / React Three Fiber, Framer Motion, and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open the project folder in VS Code.
4. Open Terminal and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Add your profile photo

Place your photograph in the `public` folder and name it exactly:

`profile.jpg`

The hero section will use `/profile.jpg`. Until you add it, a clearly marked placeholder is shown.

## Contact form

The contact form validates the fields and opens the visitor's default email application using a prefilled `mailto:` message. It does not send messages through a server. For direct website submissions, connect a form service or backend before publishing.

## Before publishing

- Replace `public/profile.jpg` with your own photo.
- Add your real CV as `public/cv.pdf` and connect a download button if desired.
- Add real social profile links when available.
- Add verified project technologies, screenshots, and repository links when you have them.
- Test on mobile and desktop.
