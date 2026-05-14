# Quick Start: Backend with PostgreSQL

**Goal:** Get backend running with PostgreSQL in 5 minutes  
**Prerequisites:** PostgreSQL installed or Docker available

---

## 🚀 5-Minute Setup

### Step 1: Start PostgreSQL (Choose One)

#### Option A: PostgreSQL Already Installed
```bash
# Windows: PostgreSQL service should auto-start
# Verify it's running:
psql -U postgres -h localhost

# Type: \q to exit
```

#### Option B: Docker (Recommended)
```bash
# Create and start PostgreSQL container
docker run --name asap-postgresql \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -d postgres:15

# Verify it's running
docker ps
```

#### Option C: WSL
```bash
sudo service postgresql start
```

### Step 2: Create Database

```bash
# Create the database
psql -U postgres -h localhost -c "CREATE DATABASE \"asap-kerala-lms\";"

# Verify
psql -U postgres -h localhost -l
# You should see: asap-kerala-lms in the list
```

### Step 3: Setup Backend

```bash
# Navigate to backend
cd backend

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Start server
npm run dev
```

### Step 4: Verify It Works

In a new terminal:
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Expected response:
# {"status":"Server is running","database":"PostgreSQL"}
```

---

## ✅ You're Done!

Your backend is now running on PostgreSQL at `http://localhost:5000`

---

## 📋 Environment File (.env)

If installation fails, check your `.env` file:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=asap-kerala-lms

JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:5173
API_URL=http://localhost:5000
```

---

## 🔧 If Something Goes Wrong

### "ECONNREFUSED - Cannot connect"
```bash
# PostgreSQL not running

# Docker
docker start asap-postgresql

# Windows - Check Services or restart PostgreSQL

# WSL
sudo service postgresql start
```

### "Database does not exist"
```bash
psql -U postgres -h localhost -c "CREATE DATABASE \"asap-kerala-lms\";"
```

### "Port 5432 in use"
```bash
# Change port in .env:
# DB_PORT=5433
```

### "Node modules issues"
```bash
rm -rf node_modules
npm install
```

---

## 📊 Test Your API

### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "9876543210"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Check Your Profile
```bash
# Replace TOKEN with the token from login response
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"
```

---

## 🎯 Next Steps

1. ✅ Backend running with PostgreSQL
2. Create `src/services/api.ts` in frontend
3. Connect frontend to backend APIs
4. Update remaining 7 controllers (guide: TYPEORM_CONTROLLER_GUIDE.md)

---

**Status:** Backend ready for API testing and frontend integration

**Useful Links:**
- Setup Guide: `POSTGRESQL_SETUP_GUIDE.md`
- Migration Summary: `POSTGRESQL_MIGRATION_SUMMARY.md`
- Controller Guide: `TYPEORM_CONTROLLER_GUIDE.md`
