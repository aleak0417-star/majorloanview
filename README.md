# majorloanviewmaster
# LoanView: Loan Management Dashboard

This project is a comprehensive loan management dashboard built with Next.js and Firebase. It allows users to browse, compare, and apply for various types of loans, all powered by a real-time database and featuring AI-driven insights.

This application was bootstrapped and developed in **Firebase Studio**.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (Firestore & Authentication)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Internationalization**: `i18next`-style JSON files with a custom provider.
- **Deployment**: Assumed to be on Firebase Hosting or Vercel.

## Key Features

- **User Authentication**: Secure sign-up and login with Firebase Authentication.
- **Loan Dashboard**: View and filter loan products from various banks in real-time from Firestore.
- **Loan Comparison**: Compare different loan types and calculate EMIs.
- **Multi-step Application Form**: A guided flow for users to apply for loans.
- **AI Loan Advisor**: Get personalized loan suggestions using a Genkit flow.
- **Internationalization**: Supports multiple languages across the UI.
- **PDF Report Generation**: Users can download a comprehensive report summarizing their data.

## Getting Started

To get the application running locally, follow these steps:

### 1. Prerequisites

- Node.js (v18 or later)
- npm or yarn

### 2. Set up Environment Variables

You need a Firebase project to connect the application to. Once you have a project, create a `.env.local` file in the root of the project and add your Firebase configuration keys:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Install Dependencies

Install the project dependencies using npm:

```bash
npm install
```

### 4. Seed the Database (Optional but Recommended)

To populate your Firestore database with initial bank and loan product data, run the seed script:

```bash
npm run seed:firestore
```

### 5. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will now start, usually on [http://localhost:3000](http://localhost:3000). If that port is busy, Next.js will automatically pick a new one and show it to you in the terminal.
