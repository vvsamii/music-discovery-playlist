# SONORA frontend

React + Vite frontend for the Django music-discovery API.

## Run locally
1. Start Django from the repository root: `python manage.py runserver`
2. In another terminal: `cd frontend && npm install && npm run dev`
3. Open `http://localhost:5173`.

Vite proxies `/api/*` to Django and strips the `/api` prefix. For a deployed frontend, set `VITE_API_BASE` to the API root (for example `/api` if your deployment routes it that way).

The app uses Django session cookies and fetches `/csrf` before unsafe requests.
