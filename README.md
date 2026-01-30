# 📋 Task Management REST API

A professional, scalable REST API built with Node.js, Express.js, and MongoDB for complete task management with CRUD operations. This project demonstrates industry-standard backend development practices suitable for portfolio and production use.

---

## 🎯 Project Overview

This API provides a comprehensive task management system with features including:

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- 🔍 Advanced filtering, pagination, and search
- 📊 Task statistics and analytics
- ✨ Soft delete functionality
- 🛡️ Robust error handling and validation
- 📱 RESTful API design principles
- 🏗️ Modular and scalable architecture

---

## 🛠️ Tech Stack

| Technology            | Purpose                         |
| --------------------- | ------------------------------- |
| **Node.js**           | JavaScript runtime environment  |
| **Express.js**        | Web application framework       |
| **MongoDB**           | NoSQL database                  |
| **Mongoose**          | MongoDB object modeling         |
| **express-validator** | Request validation              |
| **dotenv**            | Environment variable management |
| **nodemon**           | Development auto-restart        |
| **cors**              | Cross-Origin Resource Sharing   |

---

## 📁 Folder Structure

```
task-management-api/
│
├── src/
│   ├── config/
│   │   └── db.js                    # Database connection configuration
│   │
│   ├── routes/
│   │   └── task.routes.js           # API route definitions
│   │
│   ├── controllers/
│   │   └── task.controller.js       # Request/response handling
│   │
│   ├── services/
│   │   └── task.service.js          # Business logic layer
│   │
│   ├── models/
│   │   └── task.model.js            # Mongoose schema & model
│   │
│   ├── middlewares/
│   │   ├── error.middleware.js      # Global error handling
│   │   └── validate.middleware.js   # Input validation rules
│   │
│   ├── utils/
│   │   └── apiResponse.js           # Standardized API responses
│   │
│   ├── app.js                       # Express app configuration
│   └── server.js                    # Server entry point
│
├── .env                             # Environment variables
├── .gitignore                       # Git ignore rules
├── package.json                     # Project dependencies
└── README.md                        # Project documentation
```

### 📂 Architecture Explanation

**Separation of Concerns:**

- **Routes**: Define API endpoints and attach middleware
- **Controllers**: Handle HTTP requests/responses, no business logic
- **Services**: Contain all business logic and database operations
- **Models**: Define data structure and validation rules
- **Middlewares**: Reusable validation and error handling
- **Utils**: Helper functions for consistent responses

This layered architecture ensures:

- ✅ Easy testing and maintenance
- ✅ Code reusability
- ✅ Clear separation of responsibilities
- ✅ Scalability for future features

---

## 📡 API Endpoints

### Base URL

```
http://localhost:5000/api/v1
```

### Endpoints Table

| Method     | Endpoint                  | Description                               | Request Body                                                                     |
| ---------- | ------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------- |
| **POST**   | `/tasks`                  | Create a new task                         | `{ title, description, status, priority, dueDate, tags }`                        |
| **GET**    | `/tasks`                  | Get all tasks (with pagination & filters) | Query params: `page`, `limit`, `status`, `priority`, `search`, `sortBy`, `order` |
| **GET**    | `/tasks/:id`              | Get single task by ID                     | -                                                                                |
| **PUT**    | `/tasks/:id`              | Update task by ID                         | `{ title, description, status, priority, dueDate, tags }`                        |
| **DELETE** | `/tasks/:id`              | Delete task by ID                         | -                                                                                |
| **GET**    | `/tasks/stats`            | Get task statistics                       | -                                                                                |
| **GET**    | `/tasks/search?q=keyword` | Search tasks by text                      | Query param: `q`                                                                 |

---

## 📝 Request & Response Examples

### 1️⃣ Create Task

**POST** `/api/v1/tasks`

**Request Body:**

```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API documentation for the task management system",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-02-15",
  "tags": ["documentation", "urgent"]
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "statusCode": 201,
  "message": "Task created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API documentation for the task management system",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-02-15T00:00:00.000Z",
    "tags": ["documentation", "urgent"],
    "isOverdue": false,
    "createdAt": "2026-01-30T04:48:22.000Z",
    "updatedAt": "2026-01-30T04:48:22.000Z"
  }
}
```

---

### 2️⃣ Get All Tasks (with Pagination & Filters)

**GET** `/api/v1/tasks?page=1&limit=10&status=pending&priority=high&sortBy=createdAt&order=desc`

**Response (200 OK):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Complete project documentation",
      "description": "Write comprehensive README and API documentation",
      "status": "pending",
      "priority": "high",
      "dueDate": "2026-02-15T00:00:00.000Z",
      "tags": ["documentation", "urgent"],
      "createdAt": "2026-01-30T04:48:22.000Z",
      "updatedAt": "2026-01-30T04:48:22.000Z"
    }
  ],
  "meta": {
    "pagination": {
      "currentPage": 1,
      "totalPages": 1,
      "pageSize": 10,
      "totalItems": 1,
      "hasNextPage": false,
      "hasPrevPage": false
    }
  }
}
```

---

### 3️⃣ Get Single Task

**GET** `/api/v1/tasks/65a1b2c3d4e5f6g7h8i9j0k1`

**Response (200 OK):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task retrieved successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API documentation",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-02-15T00:00:00.000Z",
    "tags": ["documentation", "urgent"],
    "isOverdue": false,
    "createdAt": "2026-01-30T04:48:22.000Z",
    "updatedAt": "2026-01-30T04:48:22.000Z"
  }
}
```

---

### 4️⃣ Update Task

**PUT** `/api/v1/tasks/65a1b2c3d4e5f6g7h8i9j0k1`

**Request Body:**

```json
{
  "status": "in-progress",
  "priority": "urgent"
}
```

**Response (200 OK):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task updated successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API documentation",
    "status": "in-progress",
    "priority": "urgent",
    "dueDate": "2026-02-15T00:00:00.000Z",
    "tags": ["documentation", "urgent"],
    "createdAt": "2026-01-30T04:48:22.000Z",
    "updatedAt": "2026-01-30T05:15:30.000Z"
  }
}
```

---

### 5️⃣ Delete Task

**DELETE** `/api/v1/tasks/65a1b2c3d4e5f6g7h8i9j0k1`

**Response (200 OK):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task deleted successfully",
  "data": {
    "id": "65a1b2c3d4e5f6g7h8i9j0k1"
  }
}
```

---

### 6️⃣ Get Task Statistics

**GET** `/api/v1/tasks/stats`

**Response (200 OK):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task statistics retrieved successfully",
  "data": {
    "total": 15,
    "byStatus": [
      { "_id": "pending", "count": 5 },
      { "_id": "in-progress", "count": 7 },
      { "_id": "completed", "count": 3 }
    ],
    "byPriority": [
      { "_id": "low", "count": 3 },
      { "_id": "medium", "count": 6 },
      { "_id": "high", "count": 4 },
      { "_id": "urgent", "count": 2 }
    ]
  }
}
```

---

### 7️⃣ Search Tasks

**GET** `/api/v1/tasks/search?q=documentation`

**Response (200 OK):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Search completed successfully",
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Complete project documentation",
      "description": "Write comprehensive README and API documentation",
      "status": "pending",
      "priority": "high"
    }
  ]
}
```

---

## 🚀 Setup & Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation Steps

1. **Clone or download the project**

```bash
cd c:/Users/yashp/Desktop/wOrK/Node.js/API
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

   The `.env` file is already created with default values:

   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/task_management_db
   API_VERSION=v1
   ```

   **For MongoDB Atlas (Cloud):**
   Replace `MONGODB_URI` with your Atlas connection string:

   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task_management_db
   ```

4. **Start MongoDB (if using local)**

   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   ```

5. **Run the application**

   **Development mode (with auto-restart):**

   ```bash
   npm run dev
   ```

   **Production mode:**

   ```bash
   npm start
   ```

6. **Verify server is running**

   Open browser and visit: `http://localhost:5000`

   You should see:

   ```json
   {
     "success": true,
     "message": "Welcome to Task Management API",
     "version": "v1"
   }
   ```

---

## 🔧 Environment Variables

| Variable      | Description               | Default Value                                  |
| ------------- | ------------------------- | ---------------------------------------------- |
| `PORT`        | Server port number        | `5000`                                         |
| `NODE_ENV`    | Environment mode          | `development`                                  |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/task_management_db` |
| `API_VERSION` | API version prefix        | `v1`                                           |

---

## 🧪 Testing with Postman

### Import Collection

1. Open Postman
2. Create a new collection named "Task Management API"
3. Set up environment variables:
   - Variable: `base_url`
   - Value: `http://localhost:5000/api/v1`

### Test Scenarios

#### ✅ Scenario 1: Create Multiple Tasks

1. **POST** `{{base_url}}/tasks`
   - Create 3-5 tasks with different priorities and statuses

#### ✅ Scenario 2: Retrieve & Filter

1. **GET** `{{base_url}}/tasks` - Get all tasks
2. **GET** `{{base_url}}/tasks?status=pending` - Filter by status
3. **GET** `{{base_url}}/tasks?priority=high&limit=5` - Filter by priority

#### ✅ Scenario 3: Update & Delete

1. **GET** `{{base_url}}/tasks` - Get a task ID
2. **PUT** `{{base_url}}/tasks/:id` - Update the task
3. **DELETE** `{{base_url}}/tasks/:id` - Delete the task

#### ✅ Scenario 4: Advanced Features

1. **GET** `{{base_url}}/tasks/stats` - View statistics
2. **GET** `{{base_url}}/tasks/search?q=keyword` - Search tasks
3. **GET** `{{base_url}}/tasks?page=2&limit=5&sortBy=priority&order=desc` - Pagination

### Sample Postman Requests

**Create Task:**

```
POST http://localhost:5000/api/v1/tasks
Content-Type: application/json

{
  "title": "Build authentication system",
  "description": "Implement JWT-based authentication with refresh tokens",
  "status": "pending",
  "priority": "urgent",
  "dueDate": "2026-02-10",
  "tags": ["security", "backend"]
}
```

**Get All Tasks with Filters:**

```
GET http://localhost:5000/api/v1/tasks?page=1&limit=10&status=pending&sortBy=createdAt&order=desc
```

---

## ✨ Key Features Explained

### 1️⃣ Pagination

Control the number of results returned:

```
GET /api/v1/tasks?page=2&limit=10
```

- Returns 10 tasks from page 2
- Includes metadata: `totalPages`, `currentPage`, `hasNextPage`

### 2️⃣ Filtering

Filter tasks by status or priority:

```
GET /api/v1/tasks?status=completed&priority=high
```

### 3️⃣ Sorting

Sort by any field in ascending or descending order:

```
GET /api/v1/tasks?sortBy=dueDate&order=asc
```

### 4️⃣ Search

Full-text search across title and description:

```
GET /api/v1/tasks/search?q=documentation
```

### 5️⃣ Soft Delete

Tasks are marked as deleted but not removed from database:

- Allows data recovery
- Maintains referential integrity

### 6️⃣ Validation

Comprehensive input validation:

- Required fields check
- Data type validation
- Custom business rules (e.g., future dates only)

### 7️⃣ Error Handling

Standardized error responses:

- Validation errors (400)
- Not found errors (404)
- Database errors (500)
- Invalid ObjectId (400)

---

## 🎓 Learning Outcomes

This project demonstrates:

✅ **RESTful API Design** - Proper HTTP methods and status codes  
✅ **MVC Architecture** - Separation of concerns  
✅ **Database Modeling** - Schema design with Mongoose  
✅ **Input Validation** - Request validation with express-validator  
✅ **Error Handling** - Global error middleware  
✅ **Code Organization** - Modular and scalable structure  
✅ **Best Practices** - Industry-standard coding patterns  
✅ **Documentation** - Professional README and code comments

---

## 🔒 Data Validation Rules

### Task Schema Validation

| Field         | Type   | Required | Validation                                         |
| ------------- | ------ | -------- | -------------------------------------------------- |
| `title`       | String | ✅ Yes   | 3-100 characters                                   |
| `description` | String | ✅ Yes   | 10-500 characters                                  |
| `status`      | String | ❌ No    | `pending`, `in-progress`, `completed`, `cancelled` |
| `priority`    | String | ❌ No    | `low`, `medium`, `high`, `urgent`                  |
| `dueDate`     | Date   | ❌ No    | Must be future date (ISO 8601)                     |
| `tags`        | Array  | ❌ No    | Array of strings                                   |

---

## 🐛 Common Issues & Solutions

### Issue 1: MongoDB Connection Failed

**Error:** `MongooseServerSelectionError`

**Solution:**

- Ensure MongoDB is running: `net start MongoDB` (Windows)
- Check connection string in `.env`
- For Atlas: Whitelist your IP address

### Issue 2: Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**

- Change `PORT` in `.env` to another value (e.g., `5001`)
- Or kill the process using port 5000

### Issue 3: Validation Errors

**Error:** `Validation Error`

**Solution:**

- Check request body matches schema requirements
- Ensure all required fields are provided
- Verify data types are correct

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas Setup](https://www.mongodb.com/cloud/atlas)
- [Postman Documentation](https://learning.postman.com/)
- [REST API Best Practices](https://restfulapi.net/)

---

## 🚀 Future Enhancements

Potential features to add:

- 🔐 User authentication (JWT)
- 👥 Multi-user support
- 📎 File attachments
- 🔔 Task reminders
- 📊 Advanced analytics
- 🔄 Task dependencies
- 📧 Email notifications
- 🌐 GraphQL API

---

## 📄 License

This project is open-source and available under the ISC License.

---

## 👨‍💻 Author

**Your Name**  
Portfolio Project - Task Management REST API  
Built with ❤️ using Node.js, Express.js, and MongoDB

---

## 🎯 Portfolio Ready

This project is:

- ✅ Production-ready code quality
- ✅ Industry-standard architecture
- ✅ Comprehensive documentation
- ✅ Professional error handling
- ✅ Scalable and maintainable
- ✅ Perfect for internship/fresher roles

**Ready to showcase in your portfolio and GitHub!** 🌟

---

## 📞 Support

For questions or issues:

1. Check this README thoroughly
2. Review code comments
3. Test with Postman
4. Check MongoDB connection

---

**Happy Coding! 🚀**
