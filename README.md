# Full Stack Stock Market Monorepo

Welcome to the **Full Stack Stock Market Monorepo**! This repository serves as a comprehensive solution for building a full stack stock market application, encompassing both frontend and backend capabilities. The project is designed with modern technologies, best practices, and performance in mind. Below, you'll find detailed documentation for setting up, developing, and contributing to this monorepo.

---

## Table of Contents

1. [Overview](#overview)
2. [Technologies Used](#technologies-used)
3. [Getting Started](#getting-started)
4. [Project Structure](#project-structure)
5. [Development Guidelines](#development-guidelines)
6. [Performance Considerations](#performance-considerations)
7. [Expected Behaviors and Edge Cases](#expected-behaviors-and-edge-cases)
8. [Contributing](#contributing)
9. [License](#license)

---

## Overview

The **Full Stack Stock Market Monorepo** is designed to provide a scalable, maintainable, and performant web application for stock market analysis and trading simulation. It leverages modern frameworks and tools with a focus on developer experience and strict adherence to TypeScript best practices.

---

## Technologies Used

This project uses the following key technologies:

### Frontend:
- **Angular 19**: For building dynamic, single-page applications.
  - **Change Detection Strategy**: `OnPush`
  - **Standalone Components**: For improved modularity and performance.
- **Tailwind CSS**: A utility-first CSS framework for styling.
- **TypeScript** (strict mode): Ensuring type safety and code quality.

### Backend:
- **NestJS (latest)**: A progressive Node.js framework for building efficient and scalable server-side applications.
- **Prisma**: An ORM for database management and schema migrations.
- **JWT (JSON Web Tokens)**: For secure user authentication and authorization.

### Infrastructure:
- **Docker**: Containerization for consistent development and deployment environments.

---

## Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js**: Version `>=18.x`
- **npm** or **yarn**
- **Docker**: Version `>=20.x`

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/sisovin/full-stack-stock-market.git
cd full-stack-stock-market
npm install
```

### Running the Application

1. **Development Mode**:
   - Start the backend server:
     ```bash
     cd backend
     npm run start:dev
     ```
   - Start the frontend application:
     ```bash
     cd frontend
     npm start
     ```

2. **Using Docker**:
   - Build and start services:
     ```bash
     docker-compose up --build
     ```

---

## Project Structure

The repository is organized as follows:

```plaintext
full-stack-stock-market/
├── frontend/            # Angular application
│   ├── src/             # Source code
│   ├── tailwind.config.js  # Tailwind configuration
│   └── angular.json     # Angular configurations
├── backend/             # NestJS application
│   ├── src/             # Source code
│   ├── prisma/          # Prisma schema and migrations
│   └── .env             # Environment variables
├── docker-compose.yml   # Docker configuration
├── README.md            # Documentation
└── package.json         # Project dependencies
```

---

## Development Guidelines

### 1. Break Down Complex Tasks
When implementing features or fixing bugs, ensure tasks are broken down into small, atomic prompts. This simplifies development, testing, and review.

### 2. Specify Exact Versions
- Angular `19.x`
- NestJS (latest version as per `npm`)
- Prisma `>=4.x`
- Tailwind CSS `>=3.x`

### 3. TypeScript Strict Mode
Enable TypeScript strict mode in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

### 4. Architectural Patterns
- Use Angular's `OnPush` change detection strategy wherever possible for performance.
- Prefer standalone components over modules to enhance modularity and reduce bundle size.

---

## Performance Considerations

1. **Frontend**:
   - Leverage Angular's `OnPush` change detection for better performance.
   - Use lazy loading for modules and components to optimize initial load time.
   - Minimize DOM manipulations and prefer reusable components.

2. **Backend**:
   - Optimize database queries using Prisma.
   - Cache frequently accessed data using in-memory caching (e.g., Redis).
   - Use rate limiting and throttling to handle high traffic efficiently.

3. **General**:
   - Use Docker to ensure consistent environments across development, staging, and production.
   - Regularly audit dependencies and update to the latest versions for security and performance.

---

## Expected Behaviors and Edge Cases

1. **User Authentication**:
   - Users should be able to log in using valid credentials.
   - Invalid credentials must result in a meaningful error message.
   - Expired tokens should redirect users to the login page.

2. **Stock Data**:
   - Stock market data should refresh every 30 seconds.
   - Handle API downtime gracefully by showing a fallback message.

3. **Error Handling**:
   - Display user-friendly error messages for both frontend and backend failures.
   - Log backend errors for debugging purposes without exposing sensitive details.

---

## Contributing

We welcome contributions! To get started:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/your-feature-name`.
3. Make your changes, following the [Development Guidelines](#development-guidelines).
4. Submit a pull request with a detailed description of your changes.

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.
