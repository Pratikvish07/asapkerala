# PostgreSQL/TypeORM Controller Update Guide

**Status:** Converting all controllers from Mongoose to TypeORM  
**Completed:** authController.ts  
**Remaining:** 7 controllers  

---

## 🔄 Conversion Pattern

All controllers follow the same pattern. Here's how to convert each one:

### Pattern Overview

#### Before (Mongoose):
```typescript
import { User } from '../models/User';

// Direct model usage
const user = await User.findOne({ email: 'user@example.com' });
const newUser = new User({ name: 'John', email: 'john@example.com' });
await newUser.save();
await User.findByIdAndUpdate(id, { name: 'Jane' });
```

#### After (TypeORM):
```typescript
import { AppDataSource } from '../config/database';
import { User } from '../models/User';

const userRepository = AppDataSource.getRepository(User);

// Repository usage
const user = await userRepository.findOne({ where: { email: 'user@example.com' } });
const newUser = userRepository.create({ name: 'John', email: 'john@example.com' });
await userRepository.save(newUser);
await userRepository.save({ ...user, name: 'Jane' });
```

---

## 🔑 Key Changes

### 1. Import AppDataSource

```typescript
// Add this import
import { AppDataSource } from '../config/database';
```

### 2. Get Repository for Each Entity

```typescript
// Pattern
const entityRepository = AppDataSource.getRepository(EntityClass);

// Examples
const userRepository = AppDataSource.getRepository(User);
const courseRepository = AppDataSource.getRepository(Course);
const enrollmentRepository = AppDataSource.getRepository(Enrollment);
```

### 3. Method Conversions

#### Find Operations

| Mongoose | TypeORM |
|----------|---------|
| `User.findOne({ email: 'x' })` | `userRepository.findOne({ where: { email: 'x' } })` |
| `User.findById(id)` | `userRepository.findOne({ where: { id } })` |
| `User.find({ role: 'student' })` | `userRepository.find({ where: { role: 'student' } })` |
| `User.countDocuments()` | `userRepository.count()` |

#### Create Operations

| Mongoose | TypeORM |
|----------|---------|
| `new User({ ... })` | `userRepository.create({ ... })` |
| `await user.save()` | `await userRepository.save(user)` |
| `User.create({ ... })` | `userRepository.create({ ... })` |

#### Update Operations

| Mongoose | TypeORM |
|----------|---------|
| `User.findByIdAndUpdate(id, { ... })` | `await userRepository.update(id, { ... })` |
| `user.prop = val; await user.save()` | `user.prop = val; await userRepository.save(user)` |

#### Delete Operations

| Mongoose | TypeORM |
|----------|---------|
| `User.deleteOne({ id })` | `await userRepository.delete({ id })` |
| `User.deleteMany({ ... })` | `await userRepository.delete({ ... })` |

#### Relations (Foreign Keys)

| Mongoose | TypeORM |
|----------|---------|
| `Enrollment.findOne({ courseId: id })` | `enrollmentRepository.find({ where: { course: { id } } })` |
| `populate('course')` | Auto-loaded with `eager: true` in entity |
| `.select('+password')` | Use repository `select` option |

---

## 📝 Controller Implementation Examples

### Example 1: Course Controller (Get All Courses)

```typescript
// Before (Mongoose)
export async function getAllCourses(req: Request, res: Response): Promise<void> {
  try {
    const courses = await Course.find({ status: 'active' })
      .populate('mentors', 'name specialization')
      .populate('createdBy', 'name email');
    
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
}

// After (TypeORM)
import { AppDataSource } from '../config/database';
import { Course } from '../models/Course';

const courseRepository = AppDataSource.getRepository(Course);

export async function getAllCourses(req: Request, res: Response): Promise<void> {
  try {
    const courses = await courseRepository.find({
      where: { status: 'active' },
      relations: ['mentors', 'createdBy'],
    });
    
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
}
```

### Example 2: Enrollment (Create)

```typescript
// Before (Mongoose)
export async function enrollCourse(req: any, res: Response): Promise<void> {
  try {
    const enrollment = new Enrollment({
      studentId: req.user.id,
      courseId: req.params.id,
      status: 'enrolled',
    });
    await enrollment.save();
    res.status(201).json({ enrollment });
  } catch (error) {
    res.status(500).json({ error: 'Failed to enroll' });
  }
}

// After (TypeORM)
import { AppDataSource } from '../config/database';
import { Enrollment } from '../models/Enrollment';
import { User } from '../models/User';
import { Course } from '../models/Course';

const enrollmentRepository = AppDataSource.getRepository(Enrollment);
const userRepository = AppDataSource.getRepository(User);
const courseRepository = AppDataSource.getRepository(Course);

export async function enrollCourse(req: any, res: Response): Promise<void> {
  try {
    const student = await userRepository.findOne({ where: { id: req.user.id } });
    const course = await courseRepository.findOne({ where: { id: req.params.id } });
    
    if (!student || !course) {
      res.status(404).json({ error: 'Student or course not found' });
      return;
    }

    const enrollment = enrollmentRepository.create({
      student,
      course,
      status: 'enrolled',
    });
    
    await enrollmentRepository.save(enrollment);
    res.status(201).json({ enrollment });
  } catch (error) {
    res.status(500).json({ error: 'Failed to enroll' });
  }
}
```

### Example 3: Test Submission

```typescript
// Before (Mongoose)
export async function submitTest(req: any, res: Response): Promise<void> {
  try {
    const testResult = new TestResult({
      testId: req.params.id,
      studentId: req.user.id,
      score: req.body.score,
      maxScore: req.body.maxScore,
      // ...
    });
    await testResult.save();
    res.json({ result: testResult });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit test' });
  }
}

// After (TypeORM)
import { AppDataSource } from '../config/database';
import { TestResult } from '../models/TestResult';
import { Test } from '../models/Test';
import { User } from '../models/User';

const testResultRepository = AppDataSource.getRepository(TestResult);
const testRepository = AppDataSource.getRepository(Test);
const userRepository = AppDataSource.getRepository(User);

export async function submitTest(req: any, res: Response): Promise<void> {
  try {
    const test = await testRepository.findOne({ where: { id: req.params.id } });
    const student = await userRepository.findOne({ where: { id: req.user.id } });
    
    if (!test || !student) {
      res.status(404).json({ error: 'Test or student not found' });
      return;
    }

    const testResult = testResultRepository.create({
      test,
      student,
      score: req.body.score,
      maxScore: req.body.maxScore,
      // ...
    });
    
    await testResultRepository.save(testResult);
    res.json({ result: testResult });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit test' });
  }
}
```

---

## 🔐 Relations & Foreign Keys

### Loading Relations

```typescript
// Load related data
const course = await courseRepository.findOne({
  where: { id: courseId },
  relations: ['mentors', 'createdBy'],
});

// Multiple levels (if needed)
const enrollment = await enrollmentRepository.findOne({
  where: { id: enrollmentId },
  relations: ['student', 'course', 'course.mentors'],
});
```

### Setting Relations

```typescript
// Mongoose way
const enrollment = new Enrollment({
  studentId: userId,
  courseId: courseId,
});

// TypeORM way
const student = await userRepository.findOne({ where: { id: userId } });
const course = await courseRepository.findOne({ where: { id: courseId } });

const enrollment = enrollmentRepository.create({
  student,  // Pass the actual object
  course,   // Pass the actual object
});
```

---

## 📊 Remaining Controllers to Update

### 1. courseController.ts
- Replace `Course.find()` → `courseRepository.find()`
- Replace `Course.findById()` → `courseRepository.findOne({ where: { id } })`
- Handle mentor relations properly

### 2. testController.ts
- Get test repository
- Handle questions (JSON field)
- Create test results with proper relations

### 3. assignmentController.ts
- Create and find assignments
- Handle submissions with student references

### 4. forumController.ts
- Create threads and replies
- Handle user relations
- Create doubt entries

### 5. placementController.ts
- Create internships and placements
- Handle applications

### 6. skillCoinController.ts
- Get student balance
- Create transactions
- Update rewards

### 7. adminController.ts
- Get users
- Approve/reject operations
- Update statistics

---

## ✅ Checklist for Each Controller

- [ ] Import AppDataSource and repositories
- [ ] Get repository for each entity used
- [ ] Replace all Mongoose methods with TypeORM
- [ ] Update relation/foreign key handling
- [ ] Remove `.select()` chains (use repository select option instead)
- [ ] Update error handling if needed
- [ ] Test each function with Postman/curl

---

## 🚀 Quick Conversion Steps

For each controller file:

1. **Add imports:**
   ```typescript
   import { AppDataSource } from '../config/database';
   import { YourEntity } from '../models/YourEntity';
   ```

2. **Add repositories at top:**
   ```typescript
   const yourRepository = AppDataSource.getRepository(YourEntity);
   ```

3. **Find & Replace pattern:**
   - `YourEntity.findOne(` → `yourRepository.findOne({where: `
   - `YourEntity.find(` → `yourRepository.find({where: `
   - `new YourEntity(` → `yourRepository.create(`
   - `.save()` → removed, just pass to `repository.save()`
   - `.populate(` → `relations: [`
   - `._id` → `.id`

4. **Test the function:**
   ```bash
   curl http://localhost:5000/api/[endpoint]
   ```

---

## 📌 Important Notes

- TypeORM repositories are much cleaner than Mongoose
- Relations are automatically loaded if `eager: true` is set in entity
- No need for `.populate()` chaining
- UUID is used instead of MongoDB ObjectId
- Transactions work better with TypeORM

---

**Status:** authController.ts ✅ Updated  
**Next:** Update remaining 7 controllers with same pattern
