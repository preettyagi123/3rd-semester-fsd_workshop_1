# Campus Complaint & Maintenance Management System

## Run on your computer
Needs Node.js 18+ and MongoDB (local Community Server or an Atlas cluster).

1. `npm install`
2. Copy `.env.example` to `.env` (for Atlas, put your connection string in `MONGO_URI`)
3. `npm run seed` (optional sample data)
4. `npm start`, then open http://localhost:3000

## Deploy (MongoDB Atlas + Render)
1. In Atlas, create a free cluster and a database user with a strong password.
2. Under Network Access, allow `0.0.0.0/0` so the host can connect.
3. Copy the connection string and add `/campus_complaints` before the `?`.
4. Push this folder to a GitHub repository.
5. In Render, create a Web Service from that repository.
   Build command: `npm install`. Start command: `npm start`.
6. Add the environment variable `MONGO_URI`, then deploy.

The free plan sleeps when idle, so open the site a few minutes before a demo.

## API (`/api/complaints`)
| Method | Path | Purpose |
|---|---|---|
| POST | / | Create |
| GET | / | List (filters: status, category, rollNo) |
| GET | /:id | View one |
| PUT | /:id | Edit while Pending |
| PUT | /:id/status | Pending, then In Progress, then Resolved |
| DELETE | /:id | Delete |

Import `postman_collection.json` into Postman. Set `id` to a real complaint ID.

## How a request flows
Browser (`public/js`) calls `fetch`, Express matches a route (`routes/`), the controller
(`controllers/`) uses the Mongoose model (`models/`), MongoDB stores the data, and JSON
comes back to the page.

## Limitation
There is no login. Anyone with the link can see, change and delete complaints.
