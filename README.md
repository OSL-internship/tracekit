# Authentication

Implemented passwordless authentication for TraceKit using Google Sign-In and email OTP verification.

## Features

- Google Sign-In for new and existing users.
- Email OTP-based signup and login.
- 6-digit OTP with a 5-minute expiry.
- Resend OTP functionality with a 60-second cooldown.
- Maximum of 5 incorrect OTP attempts.
- Secure session management using HTTP-only cookies.
- Logout with server-side session invalidation.
- Protected dashboard and API routes.
- User-specific screenshot and video ownership.

## Tech Stack

- Next.js
- React
- JavaScript
- MongoDB
- Mongoose
- Google OAuth (`@react-oauth/google`)
- Google Auth Library
- Nodemailer
- Ethereal Email (development SMTP testing)
- Tailwind CSS

## Environment Variables

Create a `.env.local` file in the project root and add the following variables:

```env
MONGODB_URI=your_mongodb_connection_string

GOOGLE_CLIENT_ID=your_google_client_id
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id

SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_ethereal_username
SMTP_PASS=your_ethereal_password
SMTP_FROM=TraceKit <no-reply@tracekit.test>

OTP_SECRET=your_random_secret
```

**Note:** Replace the placeholder values with your actual credentials. Never commit `.env.local` or expose sensitive credentials on GitHub.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create `.env.local` in the project root and add the required MongoDB, Google OAuth, SMTP, and OTP secret variables.

### 3. Start the Development Server

```bash
npm run dev
```

### 4. Open the Application

Visit [http://localhost:3000](http://localhost:3000) in your browser to access TraceKit.