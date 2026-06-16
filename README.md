# Store Rating App

This is a full-stack web application developed for the intern coding challenge. It allows users to browse stores, submit ratings, and includes specialized dashboards for Store Owners and System Administrators.

## Tech Stack
- **Frontend:** React.js (Vite), React Router DOM, Axios, Vanilla CSS (Custom Design System)
- **Backend:** Node.js, Express.js, Prisma ORM
- **Database:** PostgreSQL

## User Roles
- **System Administrator:** Can add users/stores, view system statistics, and see the user directory.
- **Normal User:** Can sign up, browse stores, submit/update ratings (1 to 5 stars), and change their password.
- **Store Owner:** Can view a dashboard showing the average rating for their stores and a list of users who submitted those ratings.

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+ recommended)
- A PostgreSQL database (Local or Cloud-based like Neon/Supabase)

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory based on the `.env.example` template:
   ```bash
   cp .env.example .env
   ```
4. Update the `DATABASE_URL` in the `.env` file with your PostgreSQL connection string.
5. Push the Prisma schema to your database to create the necessary tables:
   ```bash
   npx prisma db push
   ```
6. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will run on http://localhost:5000*

### 3. Frontend Setup
1. Open a new terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The application will open in your browser (typically at http://localhost:5173).*

## Bootstrapping the Application
Since the database starts empty, follow these steps to bootstrap the platform:
1. Go to the frontend application and register a new Normal User.
2. Connect directly to your PostgreSQL database using a tool like pgAdmin, DBeaver, or your cloud provider's SQL editor.
3. Find your newly created user in the `User` table and change their `role` column from `'USER'` to `'ADMIN'`.
4. Log back in to the application as this user. You will now have access to the Admin Dashboard where you can create Store Owners and Stores entirely from the UI!
