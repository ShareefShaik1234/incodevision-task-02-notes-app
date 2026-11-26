# Notes App (Full-Stack CRUD)

A full-stack web application built for **Task 2** of the **IncodeVision Web Development Internship**, supporting complete Create, Read, Update, and Delete (CRUD) operations with persistent cloud database storage.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose ODM

## Features
- **Create:** Add new notes with a title and detailed content.
- **Read:** Automatically fetch and display saved notes sorted by most recent.
- **Update:** Edit existing notes inline and save changes to MongoDB Atlas.
- **Delete:** Remove unwanted notes cleanly from the database.

## Project Structure
- `public/index.html` — Main UI layout
- `public/style.css` — Responsive dark-theme styling
- `public/app.js` — Client-side Fetch API and DOM manipulation
- `server.js` — Express server, Mongoose schema, and REST API routes
- `package.json` — Project dependencies and metadata
- `.gitignore` — Excludes `node_modules` and `.env`

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/notes` | Fetch all saved notes |
| `POST` | `/api/notes` | Create a new note |
| `PUT` | `/api/notes/:id` | Update an existing note by ID |
| `DELETE` | `/api/notes/:id` | Delete a note by ID |

## Local Setup & Installation
1. Clone the repository: `git clone https://github.com/ShareefShaik1234/incodevision-task-02-notes-app.git`
2. Navigate into the folder: `cd incodevision-task-02-notes-app`
3. Install dependencies: `npm install`
4. Create a `.env` file in the root directory and add:
   - `MONGO_URI=your_mongodb_connection_string`
   - `PORT=5000`
5. Start the server: `node server.js`
6. Open `http://localhost:5000` in your browser.
