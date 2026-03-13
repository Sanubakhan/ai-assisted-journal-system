# Architecture Explanation

## Overview

This project is an AI-assisted journaling system. The idea is simple: users write a short journal entry after listening to a nature ambience like forest, ocean, or mountain. The system stores the entry and uses an AI model to understand the emotion in the text.

The project has three main parts:

Frontend – React with Tailwind CSS for the user interface.
Backend – Node.js with Express to handle API requests.
Database – MongoDB to store journal entries.

The backend also connects to an LLM (Groq LLaMA model) to analyze the emotion of the journal text.

---

## How the system works

The user writes a journal entry and selects an ambience (forest, ocean, or mountain).
The frontend sends the text to the backend API.
The backend sends the text to the AI model to analyze the emotion.
The AI returns information like emotion, keywords, and a short summary.

Then the backend saves everything in MongoDB:

* journal text
* ambience
* emotion
* keywords

Later, when the user opens the page, the backend calculates insights such as total entries, most common emotion, and most used ambience.

---

## How this system could scale to 100k users

If many users start using the app, we can scale the backend by running multiple server instances behind a load balancer.

The database can also be scaled using MongoDB Atlas clusters. This allows the system to store large amounts of journal data.

Another improvement would be using caching (like Redis) so frequently requested data such as insights can be returned faster.

---

## How to reduce LLM cost

AI models can be expensive if they are called too often.

To reduce cost, the system only analyzes the journal entry once when it is created. The result (emotion and keywords) is saved in the database. That way we don’t have to call the AI again every time the user views their entries.

We can also use smaller or faster models for emotion detection instead of very large models.

---

## How repeated analysis could be cached

If the same journal text is analyzed again, the system could store the previous result in a cache.

For example, we could generate a hash of the journal text and save the AI analysis result. If the same text appears again, we return the cached result instead of calling the AI model again.

This reduces both cost and response time.

---

## Protecting user journal data

Journal entries can contain personal thoughts, so security is important.

Some ways to protect the data include:

Using HTTPS so data is encrypted during communication.

Adding authentication so users can only see their own journal entries.

Using environment variables to keep API keys secure.

Limiting API requests to prevent abuse.

These steps help keep user data safe.
