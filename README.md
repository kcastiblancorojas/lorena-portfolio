# Lorena — Portfolio (MERN)

**Live site:** https://lorena-portfolio-mocha.vercel.app · **API:** https://lorena-portfolio.onrender.com/api/projects

Full-stack personal portfolio for **Karen Lorena Castiblanco Rojas**, Software Engineering in AI student at Centennial College.
COMP229 – Web Application Development, Assignments 1–4.

- **Frontend:** React 19 + Vite + React Router (`client/`)
- **Backend:** Node.js + Express 5 REST API with JWT auth (`server/`, `server.js`)
- **Database:** MongoDB Atlas via Mongoose (collections: contacts, projects, qualifications, users)
- **Design:** "Archive × Laptop" — olive desk, paper folders, scroll-driven laptop hero

## Features

- 6 pages: Home, About, Projects, Education, Services, Contact (+ Sign In / Sign Up / Messages)
- Sign up / sign in with JWT; **admin** can create, edit and delete projects, education and messages, users can only read
- Contact form saves messages to MongoDB
- Code-split pages, WebP images and lazy loading for performance

## Run locally

```bash
# 1. backend env (MyPortfolio/.env)
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
JWT_SECRET=any_long_random_text

# 2. install
npm install            # backend (root)
cd client && npm install

# 3. start frontend (5173) + backend (3000) together
npm run dev
```

## Tests

```bash
cd client
npm test          # unit tests (Vitest + React Testing Library)
npm run cy:open   # E2E tests in the Cypress app (needs npm run dev running)
npm run cy:run    # E2E headless, records a video to client/cypress/videos
```

## Deployment

| Part | Host | Settings |
|------|------|----------|
| Backend API | Render (Web Service) | root: repo root · build: `npm install` · start: `npm start` · env: `MONGODB_URI`, `JWT_SECRET` |
| Frontend | Vercel | root directory: `client` · framework: Vite · env: `VITE_API_URL=<Render URL>` |
| Database | MongoDB Atlas | network access open to the hosts |

Every push or merge to `main` redeploys both automatically (CI/CD).
