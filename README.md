# Complaint Management System

A responsive college-level web application for submitting and managing complaints. Users can create complaints, track them by ID, and admins can review, update, search, and delete complaints using a clean dashboard.

## Features

- Modern responsive design with glassmorphism and gradient styling
- Complaint submission form with validation
- Unique complaint ID generation
- Complaint tracking by ID
- Admin login with protected dashboard
- Dashboard statistics: total, pending, resolved
- Search complaints, status update, delete complaint
- JSON file-based storage for simplicity
- Timestamp and priority labels

## Tech Stack

- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js, Express.js
- Database: JSON file storage

## Folder Structure

- `public/` - static assets
- `routes/` - API route definitions
- `controllers/` - request handling logic
- `models/` - data access and storage functions
- `database/` - JSON storage file
- `views/` - HTML pages

## Setup Instructions

1. Open the project folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open a browser and navigate to:
   - `http://localhost:3000` for the user portal
   - `http://localhost:3000/admin` for the admin login

## Admin Credentials

- Email: `admin@college.com`
- Password: `Admin123`

## Notes

- Complaint data is stored in `database/complaints.json`.
- Admin authentication uses a simple token-based session for demonstration.
- This project is designed for beginner-friendly college submission and viva presentation.
