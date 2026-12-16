# Grand Egyptian Museum (GEM) Website

A student website for the Grand Egyptian Museum in Giza, Egypt.
Visitors can browse artifacts, open each artifact on its own page,
follow a timeline of ancient Egypt, and book a visit.
An admin page can add, edit and delete artifacts and manage bookings.

This is a university project demo. It is not the official museum website.
For real tickets and opening hours, see https://gem.eg

## Team members

| Name                       | Student ID | Main contribution                                                                                                               |
| -------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| روان حسين محمد انور        | 2401248430 | Database: Item and Booking models, `data.js` (10 artifacts), `seed.js`; Admin page (add/edit/delete artifacts, manage bookings) |
| دعاء عبدالستار فريد علواني | 2401248020 | Items API: GET all (with filters), GET one, POST, PUT, DELETE in `server.js`; Timeline page                                     |
| امير محمد علي              | 2401247889 | Landing page: Figma match (light and dark), theme toggle, home cards loaded from the API                                        |
| زياد سعد حسين              | 2401241522 | Bookings API (GET, POST, PUT, DELETE), error handling (400/404), server setup (`.env`, CORS, static files)                      |
| محمد مجدي عطيه             | 2401249149 | Collections (listing + search/filter) and Artifact details pages                                                                |
| محمد مهدي سلمان            | 2401244101 | Booking page form (saves to the second collection), Contact page and About page                                                 |

## Tech stack

- Front-end: HTML, CSS, JavaScript (no framework)
- Back-end: Node.js, Express
- Database: MongoDB with Mongoose

## Design reference

The landing page is rebuilt from the Figma template (light and dark themes) 
The other pages (collections, artifact details, timeline, booking, contact, about, admin) are our own design.
[Premium Stays Website Template (Figma)](https://www.figma.com/design/dpFwOk41jjWdLqG2iF18lH?node-id=41-2)

## How to run

You need Node.js and MongoDB installed and running.

```bash
cd backend
npm install
npm run seed
npm run dev
```

Then open http://localhost:5000 in your browser.
The same server serves the front-end pages and the API.

Environment variables (in `backend/.env`, see `backend/.env.example`):

- `PORT` - server port (default 5000)
- `MONGODB_URI` - MongoDB connection string (default `mongodb://127.0.0.1:27017/gem_museum`)

## Project structure

```text
GEM-Website/
  backend/    server.js, models/, data.js, seed.js, package.json
  frontend/   Phase 1 pages (HTML, CSS, JS)
```

## API routes

| Method | Route             | What it does                                                                |
| ------ | ----------------- | --------------------------------------------------------------------------- |
| GET    | /api/items        | Get all artifacts. Filters: `?category=Statues`, `?search=mask`, `?limit=3` |
| GET    | /api/items/:id    | Get one artifact                                                            |
| POST   | /api/items        | Add an artifact                                                             |
| PUT    | /api/items/:id    | Edit an artifact                                                            |
| DELETE | /api/items/:id    | Delete an artifact                                                          |
| GET    | /api/bookings     | Get all bookings, newest first                                              |
| POST   | /api/bookings     | Create a booking (from the booking form)                                    |
| PUT    | /api/bookings/:id | Edit a booking (admin: change status)                                       |
| DELETE | /api/bookings/:id | Delete a booking (admin)                                                    |
| GET    | /api/health       | Check that the server is running                                            |

Errors return JSON like `{ "error": "Item not found" }`:
400 for missing or wrong data, 404 when something is not found.

## Screenshots

Landing page (home), shown in light and dark mode.

### Light mode

![Light - Hero](screenshots/1.png)

![Light - About and collections](screenshots/2.png)

![Light - Services](screenshots/3.png)

![Light - Why visit and testimonials](screenshots/4.png)

![Light - Museum areas](screenshots/5.png)

![Light - Booking banner and footer](screenshots/6.png)

### Dark mode

![Dark - Hero](screenshots/7.png)

![Dark - About and collections](screenshots/8.png)

![Dark - Services](screenshots/9.png)

![Dark - Why visit and testimonials](screenshots/11.png)

![Dark - Museum areas](screenshots/10.png)
