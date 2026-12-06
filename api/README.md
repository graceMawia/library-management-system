# Library Management System – Backend API

## Project Overview

The Library Management System is a web-based application designed to help manage library resources and services. It provides a backend API for managing books, users, borrow requests and study-space bookings.

The project is developed as an individual capstone project using NestJS, Prisma and Supabase PostgreSQL.

## Technology Stack

- **Backend:** NestJS and TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Database hosting:** Supabase
- **Authentication:** JWT
- **Password security:** bcryptjs
- **Testing:** Jest

## Implemented Features

- Book catalogue API.
- Book and genre data management.
- User registration and login.
- Password hashing.
- JWT access-token generation.
- Borrow request functionality.
- Study-space booking functionality.
- Booking overlap checks.
- Fine calculation functionality.

Some features and integrations are still undergoing further development and testing.

## Project Structure

```text
api/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── auth/
│   ├── books/
│   ├── bookings/
│   ├── borrow-requests/
│   ├── prisma/
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/graceMawia/library-management-system.git
```

Navigate to the backend directory:

```bash
cd library-management-system/api
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the `api` directory.

Configure the following environment variables using your own database credentials and secret values:

```env
DATABASE_URL=your_database_connection_url
DIRECT_URL=your_direct_database_connection_url
JWT_SECRET=your_secure_jwt_secret
```

Never commit your `.env` file or expose database credentials and secrets.

### Database Setup

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

### Running the Application

Development mode:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
```

Production mode:

```bash
npm run start:prod
```

The API runs on port 3000 by default.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API availability |
| GET | `/books` | Retrieve the book catalogue |
| GET | `/genres` | Retrieve book genres |
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |

Additional endpoints support borrowing and space booking.

## Testing

Run unit tests:

```bash
npm run test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Run test coverage:

```bash
npm run test:cov
```

## Database Models

The database includes models for:

- Users
- Books
- Genres
- Borrow requests
- Library spaces
- Space bookings

## Project Purpose and SDG Alignment

This project supports **United Nations Sustainable Development Goal 4: Quality Education** by providing a digital platform for managing library resources and improving access to learning materials.

## Future Improvements

- Complete role-based access control and administrative features.
- Complete book reviews and star ratings.
- Improve frontend and backend integration.
- Expand automated testing.
- Complete production deployment.

## Author

Developed individually as a capstone project for the Power Learn Project Africa Full Stack Software Development programme.

## License

This project was developed for educational purposes.
