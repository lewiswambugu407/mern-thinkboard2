# Thinkboard

Full-stack note-taking application built with **MongoDB**, **Express.js**, **React**, and **Node.js**. Designed for creating, organizing, updating, and removing notes backed by a REST API and MongoDB persistence.

- **Repo:** [`lewiswambugu407/mern-thinkboard2`](https://github.com/lewiswambugu407/mern-thinkboard2)
- **Live App:** `[Add live URL here]`

---

## Core Functionality

- **Create & Update Notes:** Add new notes and edit existing titles or content.
- **Read & Delete Notes:** Load saved notes from the database and remove items no longer needed.
- **API & Schema Layer:** Express routes paired with Mongoose schemas to validate and persist note data.

---

## How Data Flows

1. **Client Action:** A user creates, edits, or deletes a note in the React UI.
2. **API Request:** The frontend sends an HTTP request (`GET`, `POST`, `PUT`, `DELETE`) to the Express backend.
3. **Database Operation:** Controllers interact with the Mongoose model to read or write documents in MongoDB and return a JSON response.

---

## Installation & Local Development

### Clone Repository

```bash
git clone [https://github.com/lewiswambugu407/mern-thinkboard2.git](https://github.com/lewiswambugu407/mern-thinkboard2.git)
cd mern-thinkboard2
