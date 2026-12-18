# Notes App

A simple full-stack Notes Application built to learn full-stack development and DevOps.

## Features

- Create notes
- View all notes
- Edit notes
- Delete notes

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Containerization:** Docker

## Project Structure

```text
notes_app/
├── frontend/
├── backend/
├── compose.yaml
└── README.md
```

## Getting Started

### 1. Start the database

```bash
docker compose up -d
```

### 2. Start the backend

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Project Goal

To understand how frontend, backend, databases and infrastructure work together to build and deploy a full-stack application.
