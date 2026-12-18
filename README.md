# Notes App

A full-stack Notes Application built from scratch to learn and understand modern web development and DevOps practices.

The application will allow users to create, view, edit, and delete notes through a simple and clean interface.

## Project Goals

- Build a complete frontend and backend application.
- Understand how frontend, backend, and databases communicate.
- Implement full CRUD (Create, Read, Update, Delete) functionality.
- Use Docker to run the database.
- Learn Git and GitHub for version control.
- Gradually learn deployment and production infrastructure.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- Node.js
- Express.js *(planned)*

### Database
- PostgreSQL
- Docker
- Docker Compose

### Version Control
- Git
- GitHub

## Features

- [x] Initial frontend setup
- [x] React + Vite + TypeScript configuration
- [x] PostgreSQL container setup using Docker Compose
- [ ] Create a note
- [ ] View all notes
- [ ] Edit a note
- [ ] Delete a note
- [ ] Connect frontend with backend
- [ ] Connect backend with PostgreSQL
- [ ] Add input validation and error handling
- [ ] Deploy the application

## Project Structure

```text
notes_app/
│
├── public/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── docker-compose.yml
├── package.json
├── index.html
└── README.md
```

*The structure will evolve as the backend and database integration are added.*

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Parmvir2345/notes_app.git
cd notes_app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 4. Start the database

Make sure Docker Desktop is running, then execute:

```bash
docker compose up -d
```

To check running containers:

```bash
docker ps
```

## Development Approach

This project is being developed step by step:

1. Frontend development
2. Backend development
3. Database integration
4. Frontend and backend communication
5. Testing and error handling
6. Dockerization of the application
7. Production deployment

## Learning Objective

The main objective is not just to build a working Notes App, but also to understand the engineering behind a full-stack application — how its components work together, how data flows between them, and how the application can eventually be deployed to production.

## Author

Developed as a hands-on full-stack development and DevOps learning project.
