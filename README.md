# HabitAI - AI-Powered Habit Tracker

A full-stack habit journaling app with AI-driven daily schedules and adaptive goal recommendations.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI + Lucide React Icons
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: NextAuth.js v5
- **AI**: OpenAI SDK
- **Containerization**: Docker + Docker Compose

## Getting Started

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- OpenAI API Key
- Google/GitHub OAuth credentials (optional)

### Setup

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Start PostgreSQL with Docker:**
   ```bash
   docker-compose up -d
   ```

3. **Configure environment variables:**
   
   Edit `.env` with your credentials:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/habittracker?schema=public"
   AUTH_SECRET="your-secret-key"
   AUTH_GOOGLE_ID="your-google-client-id"
   AUTH_GOOGLE_SECRET="your-google-client-secret"
   AUTH_GITHUB_ID="your-github-client-id"
   AUTH_GITHUB_SECRET="your-github-client-secret"
   OPENAI_API_KEY="your-openai-api-key"
   ```

4. **Run database migrations:**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## Features

- ✅ **Habit Tracking**: Create and track daily/weekly habits
- 📊 **Progress Visualization**: Weekly view with streak tracking
- 🤖 **AI Coach**: Get personalized advice from OpenAI
- 🔐 **Authentication**: Secure OAuth with Google/GitHub
- 📱 **Responsive Design**: Works on all devices

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/  # Auth endpoints
│   │   ├── habits/              # Habit CRUD
│   │   ├── logs/                # Log completion
│   │   └── recommend/           # AI recommendations
│   ├── dashboard/               # Main dashboard
│   ├── habits/new/              # Create habit form
│   ├── ai-coach/                # AI coach interface
│   └── page.tsx                 # Landing page
├── components/
│   ├── ui/                      # Shadcn components
│   ├── HabitCard.tsx
│   ├── AICoach.tsx
│   ├── AddHabitForm.tsx
│   └── Navbar.tsx
├── lib/
│   ├── auth.ts                  # NextAuth config
│   ├── prisma.ts                # Prisma client
│   └── utils.ts                 # Utilities
└── middleware.ts                # Route protection
```

## Docker Deployment

Build and run the containerized app:

```bash
# Build the image
docker build -t habit-tracker-ai .

# Run with docker-compose (includes PostgreSQL)
docker-compose up
```

## License

MIT
