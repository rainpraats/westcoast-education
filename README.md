# Westcoast Education

A TypeScript-based course management system for educational a fictional institution.

## Project Overview

This application provides a comprehensive platform for managing educational courses, including course registration, administration, and student enrollment features.

## Features

- **Course Management**: Add, view, and manage educational courses
- **Student Registration**: Sign up for courses with confirmation system
- **Admin Panel**: Administrative interface for course and student management
- **Responsive Design**: Modern UI built with SCSS/CSS
- **Type Safety**: Built with TypeScript for better development experience

## Project Structure

```
westcoast_education/
├── src/
│   ├── models/           # TypeScript interfaces (ICourse, IStudent)
│   ├── services/         # Business logic (course-services, student-services)
│   ├── pages/           # HTML pages
│   ├── assets/          # Static assets (CSS, images)
│   ├── config/          # Configuration files
│   └── utilities/       # Helper functions (DOM, HTTP client)
├── db.json             # JSON database
├── package.json        # Project dependencies
├── tsconfig.json       # TypeScript configuration
└── tdd.test.ts         # Test files
```

## Technologies Used

- **TypeScript** - Type-safe JavaScript development
- **HTML5** - Modern web markup
- **SCSS/CSS** - Styling and responsive design
- **Vitest** - Testing framework
- **JSON Server** - Mock REST API

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone [repository-url]
cd westcoast_education
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

### Running Tests

To run the test suite:

```bash
npm test
```

## Course Interface

Courses in the system follow this structure:

```typescript
interface ICourse {
  id: string;
  title: string;
  courseNumber: string;
  description: string;
  startDate: string;
  days: number;
  price: number;
  location: 'Classroom' | 'Distance';
  imageUrl: string;
}
```

## Available Pages

- **Home** (`index.html`) - Main landing page
- **All Courses** - Browse available courses
- **Course Details** - Individual course information
- **Sign Up** - Student registration
- **Add Course** - Course creation (admin)
- **Admin Panel** - Administrative dashboard
- **Confirmation** - Registration confirmation

## Development

### File Organization

- **Models**: TypeScript interfaces defining data structures
- **Services**: Business logic and API interactions
- **Utilities**: Helper functions for DOM manipulation and HTTP requests
- **Assets**: Styling (SCSS) and images

### Styling

The project uses SCSS with a modular approach:

- `_base.scss` - Base styles and variables
- `_header.scss` - Header component styles
- `_normalize.scss` - CSS normalization

## License

This project is for educational purposes.
