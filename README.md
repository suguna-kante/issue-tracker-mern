# Issue & Bug Tracker (MERN)

A full-stack issue/bug tracking app — like a slimmed-down Jira or GitHub Issues.
Users can sign up, file issues, assign them to teammates, move them through a
status workflow (`open → in-progress → resolved → closed`), and discuss them
in threaded comments.

Built with **MongoDB, Express, React, Node.js** (MERN).

## Features

- JWT authentication (register/login) with roles: `admin`, `developer`, `reporter`
- Full CRUD on issues: title, description, priority, status, assignee
- Role-aware permissions (reporters/admins can edit everything; an assignee can update status)
- Filtering by status/priority and free-text search
- Threaded comments per issue
- Clean, custom-styled React UI (no UI framework/Bootstrap — hand-rolled CSS)

## Project structure

```
issue-tracker/
├── backend/              Express + MongoDB REST API
│   ├── config/           DB connection
│   ├── controllers/      Route handler logic
│   ├── middleware/       Auth + error handling
│   ├── models/           Mongoose schemas (User, Issue, Comment)
│   ├── routes/           Express routers
│   ├── utils/            JWT helper + seed script
│   └── server.js         App entry point
└── frontend/              React (Vite) client
    └── src/
        ├── api/           Axios client
        ├── context/       Auth context/provider
        ├── components/    Reusable UI pieces
        ├── pages/         Route-level pages
        └── styles/        Global CSS
```

The two halves are completely independent apps — separate `package.json`,
separate `node_modules`, separate servers — that talk to each other over
HTTP. That's the standard way MERN apps are structured.

## Prerequisites

- [Node.js](https://nodejs.org) 18 or newer (run `node -v` to check)
- A MongoDB database. Either:
  - **Local MongoDB Community Server** ([install guide](https://www.mongodb.com/docs/manual/installation/)), or
  - A free **MongoDB Atlas** cluster ([atlas.mongodb.com](https://www.mongodb.com/cloud/atlas/register)) — no local install needed
- [VS Code](https://code.visualstudio.com/) (or any editor)
- A free [GitHub](https://github.com) account, if you want to push this up

## 1. Open the project in VS Code

Unzip the project, then in VS Code: `File → Open Folder...` → select the
`issue-tracker` folder. You'll run the backend and frontend in two separate
terminals (`` Terminal → New Terminal `` in VS Code, then click the `+` to open a second one).

## 2. Set up and run the backend

In **Terminal 1**:

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set `MONGO_URI`:
- Local Mongo running on your machine: leave the default `mongodb://127.0.0.1:27017/issue-tracker`
- Atlas: paste the connection string Atlas gives you (Database → Connect → Drivers)

Also set `JWT_SECRET` to any long random string.

Then, optionally, load some sample data so you have something to look at immediately:

```bash
npm run seed
```

This creates three demo accounts (all with password `password123`):
`admin@example.com`, `dev@example.com`, `reporter@example.com`, plus two sample issues.

Start the API:

```bash
npm run dev
```

You should see `API running on http://localhost:5000`. Visit
`http://localhost:5000/api/health` in a browser — you should see `{"status":"ok",...}`.

## 3. Set up and run the frontend

In **Terminal 2**:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Vite will print a local URL, normally `http://localhost:5173`. Open it in
your browser. Log in with one of the seeded accounts above, or register a
new one.

## 4. Push it to your own GitHub repo

From the **root** `issue-tracker` folder (not inside backend/ or frontend/):

```bash
git init
git add .
git commit -m "Initial commit: MERN issue tracker"
```

Then on GitHub.com, create a new empty repository (don't initialize it with
a README), copy the URL it gives you, and run:

```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git branch -M main
git push -u origin main
```

Both `.gitignore` files are already set up to keep `node_modules/` and your
real `.env` files out of the repo, so secrets won't get committed.

## Notes for your resume / interview prep

- Be ready to explain the JWT auth flow, the permission logic in
  `issueController.js` (who can edit vs. just change status), and why
  comments/issues are separate Mongoose models with a reference between them.
- If you want to extend it: activity history on each issue, email
  notifications on assignment, or a small chart of issues by status would
  all be natural next features to mention as "what I'd build next."
