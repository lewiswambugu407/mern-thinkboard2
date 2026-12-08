# Thinkboard

[![MongoDB](https://www.mongodb.com/) [![Express.js](https://expressjs.com/) [![React](https://react.dev/) [![Node.js](https://nodejs.org/)

Thinkboard is a full-stack note-taking web application built with **MongoDB**, **Express.js**, **React**, and **Node.js**. It pairs a responsive React client with a RESTful Express API and Mongoose models to create, read, update, and delete notes.

- **Repository:** [`lewiswambugu407/mern-thinkboard2`](https://github.com/lewiswambugu407/mern-thinkboard2)
- **Live Demo:** `[Add live URL once deployed]`

---

## Key Capabilities

- **Note Lifecycle (CRUD):** Create new notes, inspect saved items, update content in place, and delete entries.
- **RESTful Backend:** Express routes and controllers handle JSON payloads, status codes, and error responses.
- **Schema-Backed Persistence:** Mongoose models enforce structure on note documents stored in MongoDB.
- **Client–Server Separation:** Frontend UI state stays decoupled from backend persistence and routing.

---

## System Flow

```text
[React Frontend] ──(HTTP / JSON)──▶ [Express & Node API] ──(Mongoose)──▶ [MongoDB]
