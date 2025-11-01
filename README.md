# Task Management App

A professional task management web application built with React, TypeScript, and Material-UI.

## Features

- **Task Management**: Create, read, update, and delete tasks with rich attributes
- **Multiple Views**: Dashboard (list view) and Kanban board with drag-and-drop
- **Authentication**: Login/register with JWT token flow
- **Responsive Design**: Works on mobile and desktop
- **Dark/Light Theme**: Toggle between themes with preference persistence
- **Accessibility**: Keyboard navigation and screen reader support

## Tech Stack

- **Frontend**: React 19, TypeScript, Material-UI v5
- **State Management**: React Query for server state, Context API for UI state
- **Routing**: React Router v6
- **Styling**: Material-UI theming with CSS-in-JS
- **Testing**: Vitest, React Testing Library
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sarumaliniRanjan/Task_Management_App.git
cd Task_Management_App
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── api/           # API services and mock data
├── components/    # Reusable UI components
├── contexts/      # React contexts (Auth, Theme)
├── hooks/         # Custom hooks
├── pages/         # Route components
├── routes/        # Route definitions and guards
├── tests/         # Test files
├── theme/         # Material-UI theme configuration
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## Key Components

- **TaskCard**: Displays task information with actions
- **TaskModal**: Create/edit task form with validation
- **Layout**: Main application layout with navigation
- **Dashboard**: List view of tasks organized by status
- **Board**: Kanban board with drag-and-drop functionality

## Authentication

The app includes authentication scaffolding with:
- Login/Register forms
- JWT token management
- Protected routes
- User context management

*Note: Currently uses mock authentication. Replace with actual API calls in production.*

## Testing

Run tests with:
```bash
npm run test
```

Tests include:
- Unit tests for components
- Integration tests for user flows
- Mock service worker for API testing

## Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management in modals
- High contrast color schemes
- Screen reader compatibility

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run tests and linting
6. Submit a pull request

## License

This project is licensed under the MIT License.