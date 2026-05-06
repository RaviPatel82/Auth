# Auth - Authentication System

A Node.js authentication system built with Express.js that provides user authentication, OTP verification, session management, and email notifications.

## Features

- **User Authentication** - Secure user login and registration
- **OTP Verification** - One-Time Password (OTP) generation and verification via email
- **Session Management** - Track and manage user sessions
- **Email Service** - Send authentication emails and notifications
- **Database Integration** - MongoDB support with Mongoose models
- **RESTful API** - Clean API endpoints for authentication operations

## Project Structure

```
Auth/
├── server.js                 # Main server entry point
├── package.json              # Project dependencies
├── src/
│   ├── app.js                # Express app configuration
│   ├── config/
│   │   ├── config.js         # Application configuration
│   │   └── database.js       # Database connection setup
│   ├── controller/
│   │   └── auth.controller.js # Authentication logic
│   ├── model/
│   │   ├── user.model.js     # User schema and model
│   │   ├── otp.model.js      # OTP schema and model
│   │   └── sessions.model.js # Session schema and model
│   ├── routes/
│   │   └── auth.routes.js    # Authentication endpoints
│   ├── service/
│   │   └── email.service.js  # Email sending service
│   └── utils/
│       └── utils.js          # Utility functions
```

## Installation

1. Clone the repository
2. Install dependencies:

    ```bash
    npm install
    ```

3. Create a `.env` file with your configuration:
    ```
    PORT=5000
    DATABASE_URL=your_mongodb_url
    EMAIL_SERVICE=your_email_service
    EMAIL_USER=your_email
    EMAIL_PASSWORD=your_password
    ```

## Usage

Start the server:

```bash
npm start
```

The server will run on the configured port (default: 5000).

## API Endpoints

Authentication endpoints are defined in `src/routes/auth.routes.js` and handled by the controller in `src/controller/auth.controller.js`.

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Email Service** - Email notifications

## Environment Variables

- `PORT` - Server port
- `DATABASE_URL` - MongoDB connection string
- `EMAIL_SERVICE` - Email service provider
- `EMAIL_USER` - Email account username
- `EMAIL_PASSWORD` - Email account password

## License

MIT

## Author

Ravi
