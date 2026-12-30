# Abhishek Shebannavar — React Portfolio

React + Vite portfolio based on the supplied resume. It uses React Router, React hooks, React Awesome Reveal, React Toastify and React Icons.

## Run in VS Code

1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

Open the localhost address shown in the terminal (normally http://localhost:5173).

For production: `npm run build`.

## Add your assets

Place your profile image named `Abhishek.jpeg` and your resume named `Abhishek-Shebannavar-Resume.pdf` inside `public/`. The resume PDF is already included. If your photo has another name, update the image `src` in `src/pages/Home.jsx`.

## Where to edit

- `src/styles/global.css`: global colors, fonts, spacing, background, responsive styles.
- `src/pages/Home.jsx`: hero name, intro and homepage content.
- `src/pages/About.jsx`: profile, education and skills.
- `src/pages/Experience.jsx`: internship, publication and certificates.
- `src/pages/Projects.jsx`: project descriptions and technology tags.
- `src/pages/Contact.jsx`: contact details and form.
- `src/components/Navbar.jsx`: navigation labels and routes.

## React concepts used

- Components and props (`SectionTitle`).
- `useState` for mobile navigation and controlled contact form.
- `useEffect` for scroll-to-top when route changes.
- `useRef` for referencing/resetting the form.
- `map()` to render links, skills and lists.
- Event handlers and conditional rendering.
- React Router for separate page URLs.

## Contact form note

The form validates the fields, shows Toastify notifications, and opens a prefilled email in the visitor's default email app using `mailto:`. It does not send or store messages on a server. Connect a backend or form service if you need server-side submissions.
