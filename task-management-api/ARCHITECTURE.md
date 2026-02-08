# Architecture Documentation

## Overview

This is a RESTful API built following clean architecture principles with clear separation of concerns.

## Technology Stack

- **Runtime:** Node.js v18+
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Validation:** express-validator

## Architecture Layers

### 1. Routes Layer (`src/routes/`)
**Responsibility:** Define API endpoints and route requests to controllers

- Maps HTTP methods and paths to controller methods
- Applies middleware (authentication, validation)
- Defines the API contract

**Files:**
- `auth.routes.ts` - Authentication endpoints
- `task.routes.ts` - Task management endpoints
- `index.ts` - Route aggregator

### 2. Middleware Layer (`src/middleware/`)
**Responsibility:** Handle cross-cutting concerns

- **Authentication Middleware:** Verifies JWT tokens, attaches user to request
- **Validation Middleware:** Validates request data using express-validator
- **Error Middleware:** Catches and formats errors consistently

**Files:**
- `auth.middleware.ts` - JWT verification
- `validation.middleware.ts` - Request validation
- `error.middleware.ts` - Global error handling

### 3. Controller Layer (`src/controllers/`)
**Responsibility:** Handle HTTP requests and responses

- Receives requests from routes
- Delegates business logic to services
- Formats and sends HTTP responses
- Handles request/response transformations

**Files:**
- `auth.controller.ts` - Authentication request handlers
- `task.controller.ts` - Task request handlers

### 4. Service Layer (`src/services/`)
**Responsibility:** Business logic and orchestration

- Contains core application logic
- Orchestrates operations across multiple data sources if needed
- Enforces business rules
- Returns domain objects, not HTTP responses

**Files:**
- `auth.service.ts` - Authentication logic (register, login, token refresh)
- `task.service.ts` - Task management logic (CRUD operations)

### 5. Validation Layer (`src/validators/`)
**Responsibility:** Define validation rules for requests

- Uses express-validator schemas
- Validates input data types, formats, and constraints
- Provides clear error messages

**Files:**
- `auth.validator.ts` - Login, register, token refresh validations
- `task.validator.ts` - Task CRUD operation validations

### 6. Utility Layer (`src/utils/`)
**Responsibility:** Reusable helper functions

- **Password Utils:** Hashing and comparison
- **JWT Utils:** Token generation and verification
- **Error Classes:** Custom error types with HTTP status codes

**Files:**
- `password.ts` - Password hashing utilities
- `jwt.ts` - JWT token utilities
- `errors.ts` - Custom error classes

### 7. Configuration Layer (`src/config/`)
**Responsibility:** Application configuration

- Environment variable management
- Database connection setup
- Centralized configuration

**Files:**
- `index.ts` - Application configuration
- `database.ts` - Prisma client singleton

## Request Flow

```
HTTP Request
    ↓
Route Handler (routes/)
    ↓
Middleware (middleware/)
    ├── Authentication
    ├── Validation
    └── Error Handling
    ↓
Controller (controllers/)
    ↓
Service (services/)
    ↓
Database (Prisma ORM)
    ↓
Service (services/)
    ↓
Controller (controllers/)
    ↓
HTTP Response
```

## Authentication Flow

### Registration
1. User sends email, password, name
2. Validator checks email format, password length
3. Service checks if email exists
4. Service hashes password with bcrypt
5. Service creates user in database
6. Service generates access & refresh tokens
7. Service stores refresh token in database
8. Controller returns user info + tokens

### Login
1. User sends email, password
2. Validator checks email format
3. Service finds user by email
4. Service compares password with bcrypt
5. Service generates new access & refresh tokens
6. Service updates refresh token in database
7. Controller returns user info + tokens

### Protected Requests
1. Client sends request with `Authorization: Bearer <token>`
2. Auth middleware extracts token
3. Auth middleware verifies token with JWT secret
4. Auth middleware attaches user info to request
5. Request proceeds to controller/service

### Token Refresh
1. Client sends expired access token + valid refresh token
2. Service verifies refresh token
3. Service checks refresh token matches database
4. Service generates new access & refresh tokens
5. Service updates refresh token in database
6. Controller returns new tokens

## Database Schema

### Users Table
```typescript
model User {
  id           String   @id @default(uuid())
  email        String   @unique
  password     String   // Hashed with bcrypt
  name         String?
  refreshToken String?  // Current valid refresh token
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  tasks        Task[]   // One-to-many relationship
}
```

### Tasks Table
```typescript
model Task {
  id          String   @id @default(uuid())
  title       String
  description String?
  status      String   @default("pending") // pending, in-progress, completed
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([userId])      // Optimize queries by user
  @@index([status])      // Optimize filtering by status
}
```

## Security Features

### 1. Password Security
- Passwords hashed using bcrypt with 10 salt rounds
- Never stored or transmitted in plain text
- Compared using bcrypt's secure comparison

### 2. JWT Security
- Short-lived access tokens (15 minutes default)
- Long-lived refresh tokens (7 days default)
- Refresh tokens stored in database for validation
- Tokens signed with secret keys
- Separate secrets for access and refresh tokens

### 3. Authorization
- User-specific data isolation
- Tasks belong to users (userId foreign key)
- Services verify user ownership before operations
- 403 Forbidden for unauthorized access attempts

### 4. Input Validation
- All inputs validated using express-validator
- Type checking, format validation, length limits
- Prevents SQL injection (Prisma parameterized queries)
- Prevents XSS (input sanitization)

### 5. Error Handling
- Sensitive information never leaked in errors
- Stack traces only in development mode
- Consistent error response format
- Proper HTTP status codes

## API Design Principles

### RESTful Conventions
- Resources: `/users`, `/tasks`
- HTTP Methods: GET (read), POST (create), PATCH (update), DELETE (delete)
- Status Codes: 200 (success), 201 (created), 400 (bad request), 401 (unauthorized), 404 (not found)

### Pagination
```
GET /api/tasks?page=1&limit=10
```
Returns:
- Data array
- Pagination metadata (page, limit, total, totalPages)

### Filtering
```
GET /api/tasks?status=pending
```
Filters tasks by status

### Searching
```
GET /api/tasks?search=meeting
```
Case-insensitive search in task titles

### Response Format
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "pagination": { ... } // if applicable
}
```

## Error Handling Strategy

### Custom Error Classes
- `BadRequestError` (400) - Invalid input
- `UnauthorizedError` (401) - Missing/invalid auth
- `ForbiddenError` (403) - Insufficient permissions
- `NotFoundError` (404) - Resource not found
- `ConflictError` (409) - Duplicate resources
- `InternalServerError` (500) - Server errors

### Error Middleware
- Catches all errors in the application
- Formats errors consistently
- Logs unexpected errors
- Hides sensitive info in production

## Performance Optimizations

### Database
- Indexed columns (userId, status) for faster queries
- Connection pooling with Prisma
- Efficient queries with select/include

### Pagination
- Prevents loading all records at once
- Configurable page size (default 10, max 100)
- Offset-based pagination with skip/take

### Caching Opportunities (Future)
- Cache frequently accessed data
- Cache user sessions
- Use Redis for session storage

## Scalability Considerations

### Horizontal Scaling
- Stateless API (no session storage)
- Database as single source of truth
- Can deploy multiple instances behind load balancer

### Database Scaling
- PostgreSQL supports replication
- Read replicas for read-heavy workloads
- Connection pooling for efficiency

### Future Enhancements
- Rate limiting per user/IP
- Request logging and monitoring
- API versioning (/api/v1, /api/v2)
- Background job processing
- File upload support
- Email notifications
- WebSocket support for real-time updates

## Testing Strategy (Recommended)

### Unit Tests
- Test services independently
- Mock database calls
- Test business logic

### Integration Tests
- Test API endpoints
- Test with real database
- Test authentication flow

### E2E Tests
- Test complete user flows
- Test edge cases
- Test error scenarios

## Deployment Checklist

- [ ] Change JWT secrets to strong random values
- [ ] Set NODE_ENV to "production"
- [ ] Use environment variables for all sensitive data
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up database backups
- [ ] Configure logging and monitoring
- [ ] Set up rate limiting
- [ ] Run database migrations
- [ ] Health check endpoint working
- [ ] Error handling tested
- [ ] Security audit completed

## Monitoring and Logging

### Recommended Tools
- **Application Monitoring:** New Relic, DataDog
- **Error Tracking:** Sentry
- **Logging:** Winston, Morgan
- **Database Monitoring:** PostgreSQL logs, pg_stat_statements

### Key Metrics
- Request rate
- Response time
- Error rate
- Database query performance
- Authentication success/failure rate
- Active users

## Maintenance

### Regular Tasks
- Update dependencies (npm audit, npm outdated)
- Database backups
- Log rotation
- Security patches
- Performance monitoring
- User feedback review

### Database Migrations
```bash
# Create new migration
npx prisma migrate dev --name add_new_field

# Apply migrations in production
npx prisma migrate deploy
```
