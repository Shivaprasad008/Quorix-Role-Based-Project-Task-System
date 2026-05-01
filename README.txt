Vortex - Team Task Manager
===========================

A full-stack team management application built with Next.js, Prisma, and SQLite.

Key Features:
- Authentication: Secure Signup and Login with role-based access.
- Project Management: Create and track multiple projects.
- Task Orchestration: Assign tasks, set priorities, and track status.
- Premium Dashboard: Real-time stats and overdue task alerts.
- Modern Design: Glassmorphism UI with smooth animations.

Tech Stack:
- Frontend: Next.js (App Router), React 19
- Backend: Next.js API Routes
- Database: SQLite with Prisma ORM
- Auth: Next-Auth
- Styling: Vanilla CSS (Premium Design System)
- Icons: Lucide-React

Setup Instructions:
1. Install dependencies:
   npm install

2. Set up the database:
   npx prisma migrate dev --name init

3. Seed the database:
   npx prisma db seed

4. Run the application:
   npm run dev

Deployment to Railway:
1. Connect your GitHub repository to Railway.
2. Add the following environment variables:
   - DATABASE_URL="file:./dev.db"
   - NEXTAUTH_SECRET="your-secret-here"
   - NEXTAUTH_URL="https://your-app.up.railway.app"
3. Railway will automatically detect the Next.js project and deploy it.

Credentials for Demo:
Admin: admin@vortex.com / password123
Member: member@vortex.com / password123
