# AI Assisted Journal System

## Project Overview

This project is a small full-stack application where users can write journal entries after listening to nature ambience sounds like forest, ocean, or mountain.

The system stores these journal entries and uses an AI model to analyze the emotion in the text. Over time, the application also shows insights about the user's emotional patterns.

The goal of the project is to demonstrate API design, frontend integration, and the practical use of an LLM in a real application.

---

## Features

* Write a journal entry
* Select ambience (forest, ocean, mountain)
* Analyze emotion using an AI model
* Save journal entries in a database
* View previous journal entries
* See insights such as:

  * total entries
  * most common emotion
  * most used ambience
  * recent keywords

---

## Tech Stack

Frontend
React + Tailwind CSS

Backend
Node.js + Express

Database
MongoDB

AI Model
Groq LLaMA model

---

## How the System Works

1. The user writes a journal entry and selects an ambience.
2. The frontend sends the journal text to the backend.
3. The backend sends the text to the AI model to analyze emotion.
4. The AI returns emotion, keywords, and a short summary.
5. The backend stores everything in MongoDB.
6. The frontend displays the journal entries and insights.

---

## API Endpoints

### Create Journal Entry

POST /api/journal

Example request:

```id="a81bc1"
{
"userId": "123",
"ambience": "forest",
"text": "I felt calm today listening to rain."
}
```

---

### Analyze Emotion

POST /api/journal/analyze

Example request:

```id="6d4fa2"
{
"text": "Listening to ocean waves made me feel peaceful."
}
```

---

### Get User Journal Entries

GET /api/journal/:userId

Returns all journal entries for that user.

---

### Get Insights

GET /api/journal/insights/:userId

Example response:

```id="a7e4d0"
{
"totalEntries": 5,
"topEmotion": "calm",
"mostUsedAmbience": "forest",
"recentKeywords": ["peaceful","relaxed","focus"]
}
```

---

## Running the Project

### Backend

```id="bd1e8c"
cd backend
npm install
npx nodemon server.js
```

### Frontend

```id="1b2ac7"
cd frontend
npm install
npm run dev
```

The frontend will run on:

```id="f51b0d"
http://localhost:5173
```

---

## Future Improvements

* Add user authentication
* Add better UI dashboard for insights
* Add charts for mood tracking
* Support multiple users
* Add real time streaming for AI responses

---

## Conclusion
This project demonstrates how AI can be integrated into a full-stack application to analyze user emotions and generate useful insights from journal data. It shows how frontend, backend, database, and AI services can work together in a simple but practical system.
