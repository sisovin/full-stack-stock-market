# Full Stack Stock Market Monorepo

This repository contains a full stack stock market application built with Angular and NestJS. The project is organized as a monorepo using Nx, with shared libraries for interfaces and utilities.

## Project Structure

```
├── apps/
│   ├── frontend/              # Angular 19 application
│   │   ├── src/
│   └── backend/               # NestJS application
│       ├── src/
├── libs/                      # Shared libraries
│   ├── interfaces/            # Shared interfaces
│   │   ├── src/
│   └── utils/                 # Shared utilities
│       ├── src/
├── package.json
├── nx.json                    # Nx workspace configuration
├── tsconfig.base.json         # Base TypeScript configuration
└── README.md
```

## Setting Up and Running the Applications

### Frontend (Angular)

1. Navigate to the `apps/frontend` directory:
   ```
   cd apps/frontend
   ```
2. Install the dependencies:
   ```
   npm install
   ```
3. Run the Angular application:
   ```
   npm start
   ```

### Backend (NestJS)

1. Navigate to the `apps/backend` directory:
   ```
   cd apps/backend
   ```
2. Install the dependencies:
   ```
   npm install
   ```
3. Run the NestJS application:
   ```
   npm start
   ```

## Using the Shared Libraries

### Interfaces

The shared interfaces are located in the `libs/interfaces` directory. You can import and use them in your applications as follows:

```typescript
import { Stock } from '@libs/interfaces/src/stock.interface';
```

### Utilities

The shared utilities are located in the `libs/utils` directory. You can import and use them in your applications as follows:

```typescript
import { formatStockPrice } from '@libs/utils/src/stock.utils';
```
