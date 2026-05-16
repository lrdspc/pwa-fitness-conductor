# Initial Concept
pwa webapp

# Product Definition - PWA for Personal Trainers

## Vision
A Progressive Web App (PWA) designed to bridge the gap between personal trainers and their students. It serves as a centralized platform for trainers to manage students and for students to track and execute their workouts in real-time, even in environments with poor connectivity.

## Target Audience
- **Personal Trainers:** Need a management tool for workout plans, progress tracking, and student communication.
- **Students/Trainees:** Need a seamless, mobile-first interface to follow workout routines during training sessions.

## Core Features
- **Offline Support:** Ensures students can access their workout plans and log progress in gyms with limited internet access.
- **Push Notifications:** Keeps both trainers and students engaged with reminders, updates, and milestones.
- **Installability:** Provides a native app-like experience by allowing the app to be added to the home screen.
- **Invite-Only Student Access:** Students cannot self-register. Trainers create student accounts, and students access their dashboard exclusively via a secure email link.

## Functional Goals
- **Performance-First:** Instant loading and responsive UI to minimize friction during workouts.
- **Asymmetric Authentication Flow:** 
  - The Home Page (`/`) serves exclusively as the Student Login portal (Magic Link/OTP only, no signup).
  - A hidden/footer link directs to the Trainer Portal (`/login` or `/trainer`), where trainers can authenticate and manage their business.
- **User Engagement:** Gamification and interactive feedback to motivate students and maintain high retention.

## Visual Identity
- **Style:** Brutalist.
- **Characteristics:** Bold typography, raw aesthetics, and high-contrast layouts that reflect the intensity and focus of fitness training.

## Technical Constraints
- **Infrastructure:** GitHub (Source Control), Supabase (Backend/Database), Vercel (Hosting/Deployment).
