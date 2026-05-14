# PostgreSQL Setup & Configuration Guide

**Status:** Backend converted from MongoDB to PostgreSQL with TypeORM  
**Date:** May 1, 2026

---

## 🎯 What Changed

✅ **MongoDB** → ✅ **PostgreSQL**  
✅ **Mongoose** → ✅ **TypeORM**

All 12 data models have been converted to TypeORM entities.

---

## 📋 Prerequisites

### Required Software

1. **PostgreSQL Server** (v12 or higher)
   - Download: https://www.postgresql.org/download/
   - Or use Docker: `docker run --name postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres`

2. **Node.js** (v18 or higher)
   - Already installed

3. **npm** (comes with Node.js)
   - Already installed

---

## 🚀 Installation Steps

### Step 1: Install PostgreSQL

#### Option A: Windows
1. Download installer from https://www.postgresql.org/download/windows/
2. Run installer
3. Choose password for `postgres` user (default: `postgres`)
4. Choose port (default: `5432`)
5. Complete installation

#### Option B: Using Docker (Recommended)
```bash
docker run --name asap-postgresql \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=asap-kerala-lms \
  -p 5432:5432 \
  -d postgres:15
```

#### Option C: WSL (Windows Subsystem for Linux)
```bash
# Install PostgreSQL
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# Start PostgreSQL service
sudo service postgresql start

# Set postgres password
sudo -u postgres psql
\password postgres
# Enter: postgres
```

---

### Step 2: Verify PostgreSQL Installation

#### Windows Command Prompt:
```bash
# Test connection
psql -U postgres -h localhost

# If prompted for password, enter: postgres

# You should see the psql prompt:
# postgres=#
```

#### Exit psql:
```sql
\q
```

---

### Step 3: Create Database

```bash
# Connect as postgres user
psql -U postgres -h localhost

# Create database
CREATE DATABASE "asap-kerala-lms";

# List databases
\l

# Exit
\q
```

Or in one command:
```bash
psql -U postgres -h localhost -c "CREATE DATABASE \"asap-kerala-lms\";"
```

---

### Step 4: Setup Backend

```bash
cd backend

# Copy environment file
cp .env.example .env

# Install dependencies (includes TypeORM and pg)
npm install

# Start server
npm run dev
```

---

## ⚙️ Environment Configuration

### .env File

Create `backend/.env` with:

```env
# Server
PORT=5000
NODE_ENV=development

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=asap-kerala-lms

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# API
API_URL=http://localhost:5000
```

### Important Notes:
- Change `JWT_SECRET` to something random in production
- Keep `DB_PASSWORD` secure
- Update `CORS_ORIGIN` if frontend runs on different port

---

## ✅ Verify Setup Works

### Test 1: Database Connection

```bash
# From backend folder
npm run dev
```

You should see:
```
✓ PostgreSQL connected successfully
✓ Server running on http://localhost:5000
✓ Using PostgreSQL database
```

### Test 2: Health Check Endpoint

```bash
# In another terminal
curl http://localhost:5000/api/health
```

Response:
```json
{
  "status": "Server is running",
  "database": "PostgreSQL"
}
```

### Test 3: Register New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "9876543210",
    "role": "student"
  }'
```

Expected response:
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid-here",
    "name": "Test User",
    "email": "test@example.com",
    "role": "student",
    "status": "pending"
  },
  "token": "jwt-token-here"
}
```

---

## 📊 Database Tables

TypeORM will automatically create these tables:

```
users
courses
enrollments
assignments
assignment_submissions
tests
test_results
skill_coins
coin_transactions
forum_threads
forum_replies
doubts
internships
internship_applications
placements
placement_applications
rewards
reward_redemptions
attendance
certificates
```

---

## 🔧 Troubleshooting

### Error: "ECONNREFUSED 127.0.0.1:5432"

**Cause:** PostgreSQL not running

**Solution:**
```bash
# Windows - Check Services
# Or start PostgreSQL manually

# Docker
docker start asap-postgresql

# WSL
sudo service postgresql start
```

---

### Error: "password authentication failed"

**Cause:** Wrong credentials in .env

**Solution:**
1. Verify PostgreSQL user password
2. Update .env with correct password
3. Restart server

---

### Error: "database does not exist"

**Cause:** Database not created

**Solution:**
```bash
psql -U postgres -h localhost -c "CREATE DATABASE \"asap-kerala-lms\";"
```

---

### Error: "Port 5432 already in use"

**Cause:** Another PostgreSQL instance running

**Solution:**
```bash
# Find process using port 5432
# Windows:
netstat -ano | findstr :5432

# Kill the process or change port in .env
```

---

## 📚 Useful PostgreSQL Commands

```sql
-- Connect to specific database
\c asap-kerala-lms

-- List all tables
\dt

-- Describe a table
\d users

-- Show table structure with data types
\d+ users

-- Count records
SELECT COUNT(*) FROM users;

-- Delete all data (WARNING!)
DELETE FROM users;

-- Drop database (WARNING!)
DROP DATABASE "asap-kerala-lms";
```

---

## 🔐 Production Configuration

### For Production:

1. **Change JWT Secret:**
   ```env
   JWT_SECRET=generate-random-string-here
   ```
   
   Generate: `openssl rand -base64 32`

2. **Change Database Password:**
   ```bash
   # Set strong password in PostgreSQL
   ALTER USER postgres WITH PASSWORD 'strong-password-here';
   ```

3. **Set NODE_ENV:**
   ```env
   NODE_ENV=production
   ```

4. **Update CORS Origin:**
   ```env
   CORS_ORIGIN=https://your-frontend-domain.com
   ```

5. **Enable SSL for Database:**
   ```env
   DB_SSL=true
   ```

---

## 📦 Installed Packages

- **typeorm** - ORM for PostgreSQL
- **pg** - PostgreSQL client
- **express** - Web framework
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT tokens
- **cors** - Cross-origin requests
- **dotenv** - Environment variables

---

## 🚀 Next Steps

1. ✅ Backend using PostgreSQL
2. ⏭️ Create API client for frontend (`src/services/api.ts`)
3. ⏭️ Connect frontend to backend APIs
4. ⏭️ Test end-to-end workflows

---

## 📞 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Tables not created | Run migrations or restart with `synchronize: true` |
| Data not persisting | Check DB connection in .env |
| Slow queries | Check indexes are created on foreign keys |
| Memory leak | Use connection pooling (TypeORM handles this) |
| Server won't start | Check port 5000 not in use |

---

## ✨ What's Ready

✅ All 20+ database tables ready  
✅ TypeORM entities configured  
✅ PostgreSQL connection pooling  
✅ Auto table creation on startup  
✅ All 48 API endpoints ready to use  

**Database**: PostgreSQL  
**ORM**: TypeORM  
**Status**: Ready for API testing and frontend integration

---

**Last Updated:** May 1, 2026  
**Backend Status**: ✅ PostgreSQL Configured & Ready
