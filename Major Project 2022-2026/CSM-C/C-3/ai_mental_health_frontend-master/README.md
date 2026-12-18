# MindfulAI - Mental Wellness Companion

A beautiful, modern web application for tracking your mental health, getting personalized recommendations, and chatting with an AI companion.

## Features

- **Mood Tracking**: Log your daily moods with intensity levels and notes
- **Mood History**: View your emotional patterns with beautiful visualizations
- **Personalized Recommendations**: Get tailored suggestions for music, movies, books, activities, exercises, meditation, food, games, and resources based on your current mood
- **AI Companion Chat**: Have empathetic conversations with an AI trained to provide mental health support
- **Secure Authentication**: User registration and login with JWT tokens

## Prerequisites

- Node.js (v16 or higher)
- Your backend API running at `http://localhost:8000`
- Backend should have the following endpoints configured:
  - POST /signup
  - POST /login
  - POST /mood
  - GET /mood
  - GET /recommendations
  - POST /chat

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Make sure your backend API is running on port 8000

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the local development URL shown in the terminal

## Using the Application

1. **Landing Page**: Click "Start Your Journey" or "Sign In" to begin
2. **Sign Up**: Create a new account with username, email, password, and contact info
3. **Sign In**: Log in with your username and password
4. **Dashboard**: Access three main features:
   - **Mood Tracker**: Record how you're feeling
   - **Recommendations**: View personalized suggestions
   - **AI Companion**: Chat with your AI wellness companion

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Lucide React (icons)

## Design Features

- Calming teal and cyan color scheme
- Smooth animations and transitions
- Responsive design for all devices
- Beautiful gradient backgrounds
- Custom scrollbars
- Glassmorphism effects

## API Integration

The app connects to your backend API at `http://localhost:8000`. All authenticated requests include a Bearer token in the Authorization header.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.
