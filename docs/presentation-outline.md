# Capstone Presentation Outline

## Slide 1: Title

- Cloud-Based College Event Registration System
- Course: Google Cloud Digital Leader
- Your name, roll number, semester

## Slide 2: Project Overview

- Students need a simple online form to register for events
- Existing manual or fragmented registration process is inefficient
- Goal: build a cloud-native registration system with a local working prototype

## Slide 3: Local Prototype Architecture

- Frontend built with HTML, CSS, and JavaScript
- Backend built with Node.js and Express.js
- Database uses MongoDB with Mongoose
- API endpoint: `POST /register`

## Slide 4: Proposed Google Cloud Architecture

- Firebase Hosting for frontend
- Cloud Run for backend API
- Firestore for serverless cloud database
- Public accessibility without login

## Slide 5: Justification

- Firebase Hosting is easy and fast for public static websites
- Cloud Run is fully managed and serverless
- Firestore is scalable, managed, and future-friendly
- Stateless API design improves scalability and reliability

## Slide 6: Learnings and Future Scope

- Learned full-stack integration and REST API design
- Understood cloud-native and serverless architecture
- Learned differences between local prototype and cloud deployment
- Future improvements: admin panel, event capacity, email confirmation, analytics
