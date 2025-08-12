# Portfolio Backend

Backend API for the Portfolio application built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Portfolio management
- Resume analysis
- Membership management
- Admin dashboard

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   ```

## Running the Application

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication
- POST /api/v1/auth/register - Register a new user
- POST /api/v1/auth/login - Login user
- GET /api/v1/auth/me - Get current user
- GET /api/v1/auth/logout - Logout user

### Users
- GET /api/v1/users - Get all users (admin only)
- GET /api/v1/users/:id - Get single user (admin only)
- POST /api/v1/users - Create user (admin only)
- PUT /api/v1/users/:id - Update user (admin only)
- DELETE /api/v1/users/:id - Delete user (admin only)

### Portfolios
- GET /api/v1/portfolios - Get all portfolios
- GET /api/v1/portfolios/:id - Get single portfolio
- POST /api/v1/portfolios - Create portfolio
- PUT /api/v1/portfolios/:id - Update portfolio
- DELETE /api/v1/portfolios/:id - Delete portfolio

### Resumes
- GET /api/v1/resumes - Get all resumes
- GET /api/v1/resumes/:id - Get single resume
- POST /api/v1/resumes - Create resume
- PUT /api/v1/resumes/:id - Update resume
- DELETE /api/v1/resumes/:id - Delete resume

### Memberships
- GET /api/v1/memberships - Get all memberships (admin only)
- GET /api/v1/memberships/:id - Get single membership (admin only)
- POST /api/v1/memberships - Create membership (admin only)
- PUT /api/v1/memberships/:id - Update membership (admin only)
- DELETE /api/v1/memberships/:id - Delete membership (admin only)

## Error Handling

The API uses a centralized error handling mechanism. All errors are returned in the following format:

```json
{
    "success": false,
    "error": "Error message"
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. To access protected routes, include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## License

MIT 