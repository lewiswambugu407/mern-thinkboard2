# Thinkboard

[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

A full-stack **MERN** note-taking and idea board application built to help capture, organize, and manage notes through a fast REST API and responsive React frontend.

> **Live Demo:** `[Add deployment link here]` · **Repository:** `lewiswambugu407/mern-thinkboard2`

---

## Preview

![Thinkboard Screenshot](`./docs/screenshot.png` — *replace with your actual screenshot path or remove until added*)

---

## What It Does

- **Create & Edit Notes:** Jot down ideas and update existing entries cleanly.
- **Browse & Delete Notes:** View all saved notes in one place and remove outdated ones.
- **Persistent Storage:** Stores notes in MongoDB via Mongoose schemas and models.
- **Decoupled Client & Server:** React frontend communicates with an Express + Node.js backend API.

---

## Architecture Overview

```text
React Client (UI & State)
       │
       ▼  HTTP / JSON (fetch / axios)
Express & Node.js Server (Routes & Controllers)
       │
       ▼  Mongoose ODM
MongoDB Database (Notes Collection)
