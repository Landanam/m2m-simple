# User Management Application

A modern Angular 21 application for managing users with CRUD operations and real-time updates.

## Features

- **User Table** - Display users with ID, First Name, Last Name, and Created At columns
- **New User Badge** - Green badge for users created in November 2025
- **Edit Modal** - Click any row to edit user information (First Name, Last Name, Username, Password)
- **Live Updates** - Changes are immediately reflected without page reload
- **REST API Integration** - Uses MockAPI for data persistence

## Tech Stack

- Angular 21 with standalone components
- TypeScript with strict mode
- RxJS for reactive programming
- Angular Reactive Forms
- SCSS for styling
- Modern Angular features (signals, new control flow)

## Project Structure

```
src/app/
├── features/
│   └── user-management/
│       ├── components/
│       │   ├── user-list/
│       │   └── user-edit-modal/
│       └── services/
├── shared/
│   └── models/
└── core/
```

## Development

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Build for production
ng build

# Run tests
ng test
```

## API

The application uses MockAPI for backend services:

- **Base URL**: `https://691f35f0bb52a1db22c0eea5.mockapi.io/api/users`
- **GET** `/users` - Fetch all users
- **PUT** `/users/:id` - Update user by ID
