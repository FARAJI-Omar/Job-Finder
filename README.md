# 🔍 JobFinder

A modern, full-featured job search application built with Angular 20 that helps users discover job opportunities from the USA Jobs API. The application provides a seamless experience for searching, filtering, saving favorites, and managing job applications.

## ✨ Features

### 🔐 Authentication & User Management

- User registration with email validation
- Secure login/logout system
- Profile management
- Account deletion with confirmation dialog

### 🔎 Job Search & Discovery

- Job search using the USA Jobs API
- Advanced filtering by title and location
- Sort results by newest or oldest postings
- Pagination support for large result sets
- Skeleton loaders for better UX

### ⭐ Favorites Management

- Save jobs to favorites for later review
- Paginated favorites list
- One-click favorite/unfavorite from job cards
- Persistent storage across sessions

### 📝 Application Tracking

- Apply to jobs with optional notes
- Track application status (Pending, Accepted, Rejected)
- Update notes and status for each application
- Statistics dashboard showing:
  - Total applications
  - Pending applications
  - Accepted applications
  - Rejected applications
- Filter applications by status
- Paginated applications list

### 🎨 User Experience

- Responsive design with TailwindCSS
- Toast notifications for user actions
- Smooth page transitions
- Company logo generation
- Time-ago formatting for dates
- Loading states with skeleton screens

## 🛠️ Tech Stack

- **Framework**: Angular 20.3.0
- **State Management**: NgRx (Store & Effects)
- **Styling**: TailwindCSS
- **HTTP Client**: Angular HttpClient with Interceptors
- **Notifications**: Custom toaster
- **Backend**: JSON Server (mock REST API)
- **External API**: USA Jobs API

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **Angular CLI**: v20.3.13

```bash
npm install -g @angular/cli@20.3.13
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd JobFinder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create or update `src/env.ts` with your USA Jobs API credentials:

```typescript
export const env = {
  base_url: 'https://data.usajobs.gov/api/search',
  api_key: 'YOUR_API_KEY_HERE',
  jsonServerUrl: 'http://localhost:3000',
};
```

To get your USA Jobs API key:

1. Visit [USAJOBS API](https://developer.usajobs.gov/)
2. Sign up for a free account
3. Generate your API key

### 4. Start the JSON Server (Backend)

In a separate terminal:

```bash
npx json-server db.json
```

This will start the mock backend on `http://localhost:3000`

### 5. Start the Development Server

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The app will automatically reload if you change any source files.

## 📁 Project Structure

```
src/app/
├── core/
│   ├── dto/                    # Data Transfer Objects
│   ├── features/
│   │   ├── auth/              # Authentication (Login/Register)
│   │   ├── job/               # Job search, filtering, lists
│   │   └── user/              # User profile, favorites, applications
│   ├── guards/                # Route guards (auth, guest)
│   ├── interceptors/          # HTTP interceptors (API auth)
│   ├── models/                # TypeScript interfaces
│   ├── services/              # Business logic services
│   ├── shared/
│   │   ├── components/        # Reusable components
│   │   ├── directives/        # Custom directives
│   │   └── pipes/             # Custom pipes
│   ├── store/                 # NgRx state management
│   │   ├── application/       # Applications state
│   │   └── favorite/          # Favorites state
│   └── utils/                 # Helper functions
├── app.config.ts              # Application configuration
├── app.routes.ts              # Route definitions
└── app.ts                     # Root component
```

## 🎯 Key Features Explained

### State Management with NgRx

The application uses NgRx for predictable state management:

- **Favorites Store**: Manages favorite jobs with pagination
- **Applications Store**: Tracks job applications with status updates
- **Effects**: Handles side effects like API calls
- **Selectors**: Efficient data querying from the store

### HTTP Interceptor

The `apiAuthInterceptor` automatically adds authentication headers to USA Jobs API requests, keeping the API key centralized and secure.

### Guards

- **AuthGuard**: Protects routes that require authentication
- **GuestGuard**: Redirects authenticated users away from login/register

### Pagination System

Both favorites and applications support server-side pagination:

- Automatic page reload after delete/remove operations
- Tracks total items across all pages
- Backfills items from subsequent pages

