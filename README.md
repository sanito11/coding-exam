# Office Supplies Manager

A full-stack web application for tracking and managing office supply inventory, built with **Vue 3**, **Express**, and **MySQL**.

## Tech Stack

- **Frontend:** Vue 3, Vite
- **Backend:** Node.js, Express
- **Database:** MySQL (`mysql2`)

## Project Structure

```text
├── client/          # Vue 3 + Vite frontend
└── server/          # Express + MySQL backend
```

## Prerequisites

Make sure you have the following installed before getting started:

- [Node.js](https://nodejs.org) (v18+ recommended)
- [MySQL](https://mysql.com) (or XAMPP/Laragon/WAMP)

## Getting Started

### 1. Database Setup

1. Start your MySQL server.
2. Create the database and the `supplies` table by running the following SQL commands:

```sql
CREATE DATABASE IF NOT EXISTS office_supplies_manager;
USE office_supplies_manager;

CREATE TABLE supplies (
  id INT(11) NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  quantity INT(11) NOT NULL,
  low_stock_rule INT(11) DEFAULT NULL,
  PRIMARY KEY (id)
);
```

### 2. Backend Setup (`server`)

1. Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

2. Create a `.env` file in the `server` root directory and configure your environment variables:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=office_supplies_manager
```

*(Update `DB_USER` and `DB_PASSWORD` to match your local MySQL credentials.)*

3. Start the backend server:

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

### 3. Frontend Setup (`client`)

1. Open a new terminal, navigate to the `client` directory, and install dependencies:

```bash
cd client
npm install
```

2. Start the Vite development server:

```bash
npm run dev
```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`) to view the app.

## Available Scripts

### Client (`/client`)
- `npm run dev` — Starts the Vite development server
- `npm run build` — Builds the app for production
- `npm run preview` — Previews the production build locally

### Server (`/server`)
- `npm run dev` — Starts the Express server with `nodemon`
- `npm start` — Starts the Express server with Node
