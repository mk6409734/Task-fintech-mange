# Task Management System - Backend API

A complete RESTful API for managing tasks with user authentication, built with Node.js, TypeScript, Express, and Prisma.

## 🚀 Features

### Authentication & Security
- ✅ User registration and login
- ✅ JWT-based authentication (Access & Refresh tokens)
- ✅ Password hashing with bcrypt
- ✅ Secure token refresh mechanism
- ✅ Protected routes with middleware

### Task Management
- ✅ Create, Read, Update, Delete (CRUD) operations
- ✅ Pagination support
- ✅ Filter by status (pending, in-progress, completed)
- ✅ Search by title
- ✅ Toggle task status
- ✅ User-specific tasks (each user sees only their tasks)

### Technical Features
- ✅ TypeScript for type safety
- ✅ Prisma ORM for database operations
- ✅ Express.js for routing
- ✅ Input validation with express-validator
- ✅ Comprehensive error handling
- ✅ CORS enabled
- ✅ Environment-based configuration

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd task-management-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/task_management?schema=public"

# JWT Secrets (Change in production!)
JWT_ACCESS_SECRET="your-super-secret-access-token-key"
JWT_REFRESH_SECRET="your-super-secret-refresh-token-key"

# JWT Expiration
JWT_ACCESS_EXPIRATION="15m"
JWT_REFRESH_EXPIRATION="7d"

# Server
PORT=3000
NODE_ENV="development"

# CORS
CORS_ORIGIN="http://localhost:3001"
```

### 4. Set up the database
```bash
# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate
```

### 5. Start the server

**Development mode (with hot reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

The API will be available at `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### 1. Register a new user
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe" // optional
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. Refresh Access Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 4. Logout
```http
POST /api/auth/logout
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### Task Endpoints

**All task endpoints require authentication. Include the access token in the Authorization header:**
```
Authorization: Bearer <access_token>
```

#### 1. Get All Tasks (with pagination, filtering, and search)
```http
GET /api/tasks?page=1&limit=10&status=pending&search=meeting
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `status` (optional): Filter by status (pending, in-progress, completed)
- `search` (optional): Search in task titles

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Complete project",
      "description": "Finish the task management API",
      "status": "in-progress",
      "userId": "uuid",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

#### 2. Create a Task
```http
POST /api/tasks
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the task management API", // optional
  "status": "pending" // optional (default: pending)
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "uuid",
    "title": "Complete project",
    "description": "Finish the task management API",
    "status": "pending",
    "userId": "uuid",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

#### 3. Get Task by ID
```http
GET /api/tasks/:id
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Complete project",
    "description": "Finish the task management API",
    "status": "pending",
    "userId": "uuid",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

#### 4. Update a Task
```http
PATCH /api/tasks/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Updated title", // optional
  "description": "Updated description", // optional
  "status": "completed" // optional
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": "uuid",
    "title": "Updated title",
    "description": "Updated description",
    "status": "completed",
    "userId": "uuid",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-02T00:00:00.000Z"
  }
}
```

#### 5. Delete a Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

#### 6. Toggle Task Status
```http
POST /api/tasks/:id/toggle
Authorization: Bearer <access_token>
```

Cycles through statuses: pending → in-progress → completed → pending

**Response (200):**
```json
{
  "success": true,
  "message": "Task status toggled successfully",
  "data": {
    "id": "uuid",
    "title": "Complete project",
    "description": "Finish the task management API",
    "status": "in-progress",
    "userId": "uuid",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-02T00:00:00.000Z"
  }
}
```

## 🔒 Error Responses

The API uses standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (e.g., email already exists)
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "success": false,
  "message": "Error description"
}
```

**Validation Error Example:**
```json
{
  "success": false,
  "message": "[{\"title\":\"Title is required\"}]"
}
```

## 🏗️ Project Structure

```
task-management-api/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── config/
│   │   ├── database.ts        # Prisma client
│   │   └── index.ts           # Configuration
│   ├── controllers/
│   │   ├── auth.controller.ts # Auth endpoints
│   │   └── task.controller.ts # Task endpoints
│   ├── middleware/
│   │   ├── auth.middleware.ts # JWT authentication
│   │   ├── error.middleware.ts# Error handling
│   │   └── validation.middleware.ts
│   ├── routes/
│   │   ├── auth.routes.ts     # Auth routes
│   │   ├── task.routes.ts     # Task routes
│   │   └── index.ts           # Route aggregator
│   ├── services/
│   │   ├── auth.service.ts    # Auth business logic
│   │   └── task.service.ts    # Task business logic
│   ├── utils/
│   │   ├── errors.ts          # Custom error classes
│   │   ├── jwt.ts             # JWT utilities
│   │   └── password.ts        # Password hashing
│   ├── validators/
│   │   ├── auth.validator.ts  # Auth validation rules
│   │   └── task.validator.ts  # Task validation rules
│   ├── app.ts                 # Express app setup
│   └── server.ts              # Server entry point
├── .env                       # Environment variables
├── .env.example               # Environment template
├── .gitignore
├── package.json
├── tsconfig.json              # TypeScript config
└── README.md
```

## 🧪 Testing the API

You can test the API using tools like:
- **Postman** - Import the collection
- **cURL** - Command line testing
- **Thunder Client** (VS Code extension)
- **REST Client** (VS Code extension)

### Example cURL Commands

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Get Tasks:**
```bash
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**Create Task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My First Task","description":"Complete the backend","status":"pending"}'
```

## 🗄️ Database Schema

### Users Table
```sql
- id: UUID (Primary Key)
- email: String (Unique)
- password: String (Hashed)
- name: String (Optional)
- refreshToken: String (Optional)
- createdAt: DateTime
- updatedAt: DateTime
```

### Tasks Table
```sql
- id: UUID (Primary Key)
- title: String
- description: String (Optional)
- status: String (pending, in-progress, completed)
- userId: UUID (Foreign Key → users.id)
- createdAt: DateTime
- updatedAt: DateTime
```

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

## 🔐 Security Considerations

1. **Change JWT secrets** in production (`.env` file)
2. **Use HTTPS** in production
3. **Set secure CORS origins**
4. **Use environment variables** for sensitive data
5. **Implement rate limiting** for production
6. **Add request logging** for monitoring
7. **Regular security audits** with `npm audit`

## 🚀 Deployment

### Using Docker (recommended)
```dockerfile
# Create a Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
RUN npx prisma generate
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Setup
Ensure all environment variables are properly set in your deployment environment.

## 📝 License

MIT

## 👤 Author

Software Engineering Assessment Project

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues and questions, please open an issue in the repository.
