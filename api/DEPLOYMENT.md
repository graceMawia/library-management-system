# Backend Deployment Guide

## 1. Project Overview

This document explains how to configure and deploy the Library Management System backend API.

The backend is built using NestJS, TypeScript, Prisma ORM and Supabase PostgreSQL.

## 2. Prerequisites

Before deployment, ensure you have:

- A GitHub account.
- Node.js and npm.
- Access to the project repository.
- A PostgreSQL database hosted on Supabase.
- A hosting platform that supports Node.js applications.

## 3. Repository

GitHub repository:

https://github.com/graceMawia/library-management-system

The backend application is located in the `api` directory.

## 4. Environment Variables

Configure the following environment variables on the hosting platform:

- `DATABASE_URL` – PostgreSQL connection URL.
- `DIRECT_URL` – Direct database connection URL.
- `JWT_SECRET` – Secure secret used for signing JWT tokens.
- `PORT` – Port assigned by the hosting platform, if applicable.

Never upload passwords, database credentials or secret keys to GitHub.

## 5. Installation and Build

Navigate to the backend directory and install dependencies:

```bash
npm install
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

Build the application:

```bash
npm run build
```

## 6. Starting the Application

Start the production application using:

```bash
npm run start:prod
```

The application listens on the configured port, using port 3000 by default.

## 7. Verification

After deployment, verify that:

- The backend URL responds successfully.
- The `/books` endpoint returns the book catalogue.
- The `/genres` endpoint returns available genres.
- User registration and login endpoints respond correctly.
- Database connectivity is working.

## 8. Security Considerations

- Keep environment variables private.
- Use a strong JWT secret.
- Never commit `.env` files.
- Use HTTPS for production access.
- Configure appropriate access controls before production use.

## 9. Deployment Status

The backend has been tested in the GitHub Codespaces development environment.

Permanent production deployment and live production verification are pending.

## 10. Future Improvements

- Complete production deployment.
- Configure production CORS settings.
- Strengthen authentication and role-based authorization.
- Monitor application performance and errors.
