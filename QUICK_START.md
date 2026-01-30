# 🚀 QUICK START GUIDE

## Get Started in 3 Minutes!

### Step 1: Install Dependencies ✅

Already done! Dependencies installed successfully.

### Step 2: Configure MongoDB

**Option A: Local MongoDB**

```bash
# Windows - Start MongoDB service
net start MongoDB

# Verify MongoDB is running
mongosh
```

**Option B: MongoDB Atlas (Cloud - Recommended)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task_management_db
   ```

### Step 3: Start the Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start
```

### Step 4: Test the API

**Open browser:** http://localhost:5000

You should see:

```json
{
  "success": true,
  "message": "Welcome to Task Management API"
}
```

### Step 5: Import Postman Collection

1. Open Postman
2. Click **Import**
3. Select `Task_Management_API.postman_collection.json`
4. Start testing!

---

## 📝 Quick Test Commands

### Create a Task

```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My first task",
    "description": "Testing the API with a sample task",
    "status": "pending",
    "priority": "medium"
  }'
```

### Get All Tasks

```bash
curl http://localhost:5000/api/v1/tasks
```

### Get Task Statistics

```bash
curl http://localhost:5000/api/v1/tasks/stats
```

---

## 🎯 Next Steps

1. ✅ Create 5-10 sample tasks
2. ✅ Test all CRUD operations
3. ✅ Try pagination and filtering
4. ✅ Test search functionality
5. ✅ Review the code structure
6. ✅ Add to your GitHub portfolio

---

## 🐛 Troubleshooting

**MongoDB Connection Error?**

- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas: Whitelist your IP

**Port 5000 already in use?**

- Change `PORT=5001` in `.env`

**Validation errors?**

- Check request body format
- Ensure required fields are present

---

## 📚 Learn More

- Read the full `README.md` for detailed documentation
- Explore the code in `src/` folder
- Check comments in each file
- Test with Postman collection

---

**Happy Coding! 🎉**
