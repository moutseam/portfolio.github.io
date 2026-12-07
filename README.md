# Puseam — Portfolio (React)

Personal portfolio built with React + Vite.

## Run it on your computer

```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Edit the content

Everything you see on the site (name, roles, links, services, projects, email, phone) is in **`src/data.js`**.
Photos are in `src/assets/`, and the CV is `public/cv.pdf`.

## Contact form

1. Create a free form at <https://formspree.io>.
2. Copy the form ID (the part after `/f/`) into `formspreeId` in `src/data.js`.

Until then, the "Send message" button opens the visitor's email app.
Never put a Telegram bot token or any other secret in this project — a website's code is public.

## Publish

Every push to `main` builds the site and publishes it with GitHub Actions.
One-time setup: on GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
