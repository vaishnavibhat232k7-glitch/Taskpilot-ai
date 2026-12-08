# TaskPilot AI

**Turn overwhelming goals into achievable tasks.** TaskPilot AI is a responsive goal-planning and task-management web app inspired by the Product Hunt product [Goals](https://www.producthunt.com/products/goals), which turns a user's goal into a step-by-step plan with a clear next action. This project is an independent implementation with a task dashboard, editable task list, progress tracking and an AI-assisted planner.

## Problem statement
Students and working professionals often struggle to translate large goals into manageable actions. TaskPilot AI lets a user describe a goal, generates a sequenced plan, and provides a place to organize, prioritize and track the resulting tasks.

## Features
- Dashboard with task totals, completion metrics and progress visualization.
- Create, read, update, delete, search and filter tasks.
- Priority, category, due date and completion status.
- AI planner: generate a sequenced goal breakdown using Google Gemini.
- Demo planner fallback when no Gemini key is configured, so the app remains demonstrable.
- React Context API for shared task state; `useState`, `useEffect`, `useMemo`, `useCallback` and `useContext`.
- Browser localStorage persistence across refreshes.
- REST endpoints for task collection CRUD and AI plan generation.
- Responsive Tailwind CSS layout for desktop, tablet and mobile.
- Loading, validation and error states.

## Requirements
- Node.js 18.17 or later (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
# Optional: put your Gemini key in .env.local as GEMINI_API_KEY=...
npm run dev
```
Open http://localhost:3000.

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## Enable live Gemini AI
1. Create an API key at https://aistudio.google.com/app/apikey.
2. Add `GEMINI_API_KEY=your_key_here` to `.env.local`.
3. Restart the dev server.
4. Never commit `.env.local`; it is ignored by Git.

Without a key, the planner uses a deterministic demo fallback and clearly labels the output as demo mode. This is intended for local demonstration; it is not a substitute for a live AI provider during final evaluation if live AI is required.

## REST API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Read task collection |
| POST | `/api/tasks` | Create a task (title required) |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/ai/plan` | Generate a goal breakdown |

The task API is a lightweight in-memory demonstration endpoint; the interactive application uses localStorage as its durable browser-side store. For production multi-user deployment, replace the in-memory API store with a database (e.g. PostgreSQL/Supabase) and add authentication.

## Architecture
- `app/page.js` — dashboard, navigation, filters and task interactions.
- `app/layout.js` — app metadata and provider composition.
- `app/api/tasks/*` — REST task endpoints.
- `app/api/ai/plan/route.js` — Gemini integration and demo fallback.
- `components/` — reusable Sidebar, TaskCard, TaskForm and AIPlanner components.
- `context/TaskContext.js` — shared state and CRUD actions via Context API.
- `lib/` — starter data and date helpers.

## Team contribution plan
**Student 1 — Vaishnavi (Frontend & task experience)**
- Dashboard layout and navigation (`app/page.js`, `components/Sidebar.js`).
- Reusable task card and controlled task form (`components/TaskCard.js`, `components/TaskForm.js`).
- Search, filters, progress display, responsive styling and task CRUD UI.

**Student 2 — Shree Vidya (State, API & AI)**
- Context API and shared task state (`context/TaskContext.js`).
- Gemini API integration and demo fallback (`app/api/ai/plan/route.js`).
- AI planner UI (`components/AIPlanner.js`), persistence and API endpoints.

**Joint work**
- Requirements analysis, integration, testing, documentation, GitHub submission and presentation.

## Suggested presentation
1. Explain the problem and Product Hunt inspiration.
2. Demonstrate creating and editing tasks, changing priority and marking complete.
3. Demonstrate search, filters and live progress updates.
4. Enter a goal in AI Planner and generate a sequenced action plan.
5. Add generated actions to the task list and refresh to show persistence.
6. Explain Context API, REST endpoints, Gemini integration and fallback mode.

## Deployment
Deploy to Vercel by importing the GitHub repository. Add `GEMINI_API_KEY` under Project Settings → Environment Variables if live Gemini AI is desired. Redeploy after adding the variable. Note: localStorage is browser-specific and the demo REST API uses process memory; use a database for persistent shared data in production.

## License
Educational project for academic milestone submission.
