# Cloud-Based College Event Registration System

A full-stack capstone prototype for student event registration, designed to work locally today and migrate cleanly to Google Cloud services later.

## Features

- Responsive student registration form
- Express.js REST API with `POST /register`
- MongoDB + Mongoose data storage
- Input validation and proper error handling
- Loading state and success/error messages
- Stateless backend design for Cloud Run readiness

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Cloud target: Firebase Hosting + Cloud Run + Firestore

## Project Structure

```text
captown/
├── models/
│   └── Registration.js
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── .env.example
├── .gitignore
├── Dockerfile
├── firebase.json
├── package.json
└── server.js
```

## Run Locally

### Option 1: Use MongoDB Atlas (Recommended)

This is the easiest option for your capstone because:

- you do not need to install MongoDB locally
- your demo uses a real cloud database
- it is easier to explain cloud storage in your presentation

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Create MongoDB Atlas database

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user
4. Add your current IP address in Network Access
5. Copy the connection string

It will look similar to:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/college_event_registration?retryWrites=true&w=majority
```

### Step 3: Update `.env`

Edit [`.env`](/Users/ganesh/Desktop/captown/.env) and replace `MONGODB_URI` with your Atlas string:

```env
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
STORAGE_PROVIDER=mongodb
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/college_event_registration?retryWrites=true&w=majority
CORS_ORIGIN=http://localhost:3000
```

### Step 4: Start the app

```bash
npm run dev
```

Or:

```bash
npm start
```

### Step 5: Open the app

Open:

```text
http://localhost:3000
```

If Atlas is connected correctly, valid registrations will be stored in the database.

## API

### `POST /register`

Request:

```json
{
  "name": "Aarav Sharma",
  "event": "Tech Fest"
}
```

Success response:

```json
{
  "success": true,
  "message": "Registration submitted successfully.",
  "registration": {
    "id": "mongo-document-id",
    "name": "Aarav Sharma",
    "event": "Tech Fest"
  }
}
```

Validation error:

```json
{
  "success": false,
  "message": "Full name and event are required."
}
```

Health check:

```text
GET /api/health
```

## GitHub Submission Steps

Your PDF says the code and setup steps must be saved on GitHub. Do this after Atlas is working:

```bash
git init
git add .
git commit -m "Initial capstone prototype"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Google Cloud Architecture Recommendation

This is the cleanest answer for your capstone presentation:

- Frontend hosting: Firebase Hosting
- Backend API: Google Cloud Run
- Cloud database: Firestore
- Optional future integration: Pub/Sub or Cloud Functions

### Why this architecture

- Firebase Hosting makes the frontend public and fast
- Cloud Run gives you a serverless backend with no server management
- Firestore is fully managed, scalable, and easy to integrate with future services
- The backend remains stateless, which matches cloud-native design

## Migration Plan for Presentation

Your local prototype uses Express + MongoDB. In the cloud version, explain that:

1. The frontend can move from Express static hosting to Firebase Hosting
2. The backend API can run as a container on Cloud Run
3. MongoDB storage can be replaced by Firestore
4. The `POST /register` API contract can stay mostly the same
5. Only the database access layer needs major changes

This is a strong capstone answer because it shows both working software and migration understanding.

## Deploy to Cloud Run

### Step 1: Build container locally

```bash
docker build -t college-event-app .
```

### Step 2: Example Cloud Run deploy

```bash
gcloud run deploy college-event-api \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated
```

Important:

- On Cloud Run, use environment variables for configuration
- Do not hardcode secrets
- In the final cloud version, replace MongoDB with Firestore for a cleaner GCP-native solution

## Deploy Frontend to Firebase Hosting

For your capstone explanation, the frontend can later be split from the backend and hosted separately using Firebase Hosting.

Basic steps:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## PPT Slide Outline

Create a 5-6 slide presentation like this:

1. Title slide
   Cloud-Based College Event Registration System

2. Project objective and problem statement
   Students need a simple online system to register for events

3. Local prototype architecture
   Browser -> Express API -> MongoDB

4. Proposed Google Cloud architecture
   Firebase Hosting -> Cloud Run -> Firestore

5. Services used and justification
   Why Firebase Hosting, Cloud Run, and Firestore are suitable

6. Challenges, learnings, and future improvements
   Cloud deployment, database migration, scalability, future notifications

## Architecture Diagram

You can use this simple flow in your PPT:

```text
Student Browser
      |
      v
Frontend UI
      |
      v
Express REST API
      |
      v
MongoDB Atlas (local prototype)
```

Cloud version:

```text
Student Browser
      |
      v
Firebase Hosting
      |
      v
Cloud Run API
      |
      v
Firestore
```

## Important Note

The current codebase already satisfies the prototype requirement well. Your biggest next milestone is getting the database connected and then pushing the project to GitHub with this README.
