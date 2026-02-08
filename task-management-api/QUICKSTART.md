# Quick Start Guide

## Option 1: Local Development (Recommended for Development)

### Prerequisites
- Node.js v18+
- PostgreSQL database running locally

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env and update DATABASE_URL with your PostgreSQL credentials
   ```

3. **Set up database:**
   ```bash
   # Generate Prisma Client
   npm run prisma:generate
   
   # Run migrations
   npm run prisma:migrate
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **API will be available at:** `http://localhost:3000`

---

## Option 2: Docker Setup (Recommended for Production)

### Prerequisites
- Docker
- Docker Compose

### Steps

1. **Start all services:**
   ```bash
   docker-compose up -d
   ```
   This will start both PostgreSQL and the API server.

2. **API will be available at:** `http://localhost:3000`

3. **View logs:**
   ```bash
   docker-compose logs -f api
   ```

4. **Stop services:**
   ```bash
   docker-compose down
   ```

5. **Stop and remove volumes (clean slate):**
   ```bash
   docker-compose down -v
   ```

---

## Testing the API

### 1. Health Check
```bash
curl http://localhost:3000/api/health
```

### 2. Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Save the `accessToken` from the response!

### 4. Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Task",
    "description": "Complete the backend API",
    "status": "pending"
  }'
```

### 5. Get All Tasks
```bash
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## Using Postman

1. Import the `postman_collection.json` file into Postman
2. The collection automatically saves tokens after login/register
3. Test all endpoints easily!

---

## Database Management

### View Database (Prisma Studio)
```bash
npm run prisma:studio
```
Opens a browser-based database GUI at `http://localhost:5555`

### Create New Migration
```bash
npx prisma migrate dev --name your_migration_name
```

### Reset Database
```bash
npx prisma migrate reset
```

---

## Common Issues

### Issue: Port 3000 already in use
**Solution:** Change the `PORT` in `.env` file

### Issue: Database connection failed
**Solution:** Ensure PostgreSQL is running and credentials in `.env` are correct

### Issue: Prisma Client not generated
**Solution:** Run `npm run prisma:generate`

---

## Next Steps

1. ✅ Register a user
2. ✅ Login and get tokens
3. ✅ Create some tasks
4. ✅ Test pagination and filtering
5. ✅ Build your frontend (Next.js or Flutter)

For detailed API documentation, see [README.md](README.md)
