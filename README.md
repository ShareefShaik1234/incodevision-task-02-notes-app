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
```text
├── public/
│   ├── index.html      # Main UI layout
│   ├── style.css       # Responsive dark-theme styling
│   └── app.js          # Client-side Fetch API & DOM logic
├── server.js           # Express server, Mongoose schema & REST API routes
├── package.json        # Project dependencies & metadata
└── .gitignore          # Excludes node_modules and .env
