# 📖 API DOCUMENTATION

## Base URL

```
http://localhost:5000/api/v1
```

---

## 📋 Table of Contents

1. [Authentication](#authentication)
2. [Response Format](#response-format)
3. [Error Handling](#error-handling)
4. [Endpoints](#endpoints)
5. [Query Parameters](#query-parameters)
6. [Status Codes](#status-codes)

---

## 🔐 Authentication

Currently, this API is **public** (no authentication required).

**Future Enhancement:** JWT-based authentication will be added.

---

## 📦 Response Format

### Success Response

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success message",
  "data": {
    /* response data */
  },
  "meta": {
    /* optional metadata */
  }
}
```

### Error Response

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "errors": [
    /* optional error details */
  ]
}
```

---

## ❌ Error Handling

### Validation Error (400)

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation Error",
  "errors": [
    {
      "field": "title",
      "message": "Title must be at least 3 characters long",
      "value": "ab"
    }
  ]
}
```

### Not Found (404)

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Task not found"
}
```

### Server Error (500)

```json
{
  "success": false,
  "statusCode": 500,
  "message": "Internal Server Error"
}
```

---

## 🎯 Endpoints

### 1. Create Task

**Endpoint:** `POST /tasks`

**Description:** Create a new task

**Request Body:**

```json
{
  "title": "string (required, 3-100 chars)",
  "description": "string (required, 10-500 chars)",
  "status": "string (optional: pending|in-progress|completed|cancelled)",
  "priority": "string (optional: low|medium|high|urgent)",
  "dueDate": "string (optional, ISO 8601 format, future date)",
  "tags": ["array of strings (optional)"]
}
```

**Example Request:**

```json
{
  "title": "Build authentication system",
  "description": "Implement JWT-based authentication with refresh tokens and role-based access control",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-02-20",
  "tags": ["backend", "security", "authentication"]
}
```

**Success Response (201):**

```json
{
  "success": true,
  "statusCode": 201,
  "message": "Task created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Build authentication system",
    "description": "Implement JWT-based authentication with refresh tokens and role-based access control",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-02-20T00:00:00.000Z",
    "tags": ["backend", "security", "authentication"],
    "isOverdue": false,
    "createdAt": "2026-01-30T04:48:22.000Z",
    "updatedAt": "2026-01-30T04:48:22.000Z"
  }
}
```

---

### 2. Get All Tasks

**Endpoint:** `GET /tasks`

**Description:** Retrieve all tasks with optional pagination, filtering, and sorting

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `limit` | integer | 10 | Items per page (max: 100) |
| `status` | string | - | Filter by status |
| `priority` | string | - | Filter by priority |
| `search` | string | - | Search in title/description |
| `sortBy` | string | createdAt | Sort field |
| `order` | string | desc | Sort order (asc/desc) |

**Example Request:**

```
GET /tasks?page=1&limit=10&status=pending&priority=high&sortBy=dueDate&order=asc
```

**Success Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Build authentication system",
      "description": "Implement JWT-based authentication",
      "status": "pending",
      "priority": "high",
      "dueDate": "2026-02-20T00:00:00.000Z",
      "tags": ["backend", "security"],
      "createdAt": "2026-01-30T04:48:22.000Z",
      "updatedAt": "2026-01-30T04:48:22.000Z"
    }
  ],
  "meta": {
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "pageSize": 10,
      "totalItems": 25,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

---

### 3. Get Task by ID

**Endpoint:** `GET /tasks/:id`

**Description:** Retrieve a single task by its ID

**URL Parameters:**

- `id` (required): MongoDB ObjectId

**Example Request:**

```
GET /tasks/65a1b2c3d4e5f6g7h8i9j0k1
```

**Success Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task retrieved successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Build authentication system",
    "description": "Implement JWT-based authentication",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-02-20T00:00:00.000Z",
    "tags": ["backend", "security"],
    "isOverdue": false,
    "createdAt": "2026-01-30T04:48:22.000Z",
    "updatedAt": "2026-01-30T04:48:22.000Z"
  }
}
```

**Error Response (404):**

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Task not found"
}
```

---

### 4. Update Task

**Endpoint:** `PUT /tasks/:id`

**Description:** Update a task by its ID (partial update supported)

**URL Parameters:**

- `id` (required): MongoDB ObjectId

**Request Body:** (all fields optional)

```json
{
  "title": "string (3-100 chars)",
  "description": "string (10-500 chars)",
  "status": "string (pending|in-progress|completed|cancelled)",
  "priority": "string (low|medium|high|urgent)",
  "dueDate": "string (ISO 8601 format)",
  "tags": ["array of strings"]
}
```

**Example Request:**

```json
{
  "status": "in-progress",
  "priority": "urgent"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task updated successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Build authentication system",
    "description": "Implement JWT-based authentication",
    "status": "in-progress",
    "priority": "urgent",
    "dueDate": "2026-02-20T00:00:00.000Z",
    "tags": ["backend", "security"],
    "createdAt": "2026-01-30T04:48:22.000Z",
    "updatedAt": "2026-01-30T06:15:30.000Z"
  }
}
```

---

### 5. Delete Task

**Endpoint:** `DELETE /tasks/:id`

**Description:** Delete a task by its ID

**URL Parameters:**

- `id` (required): MongoDB ObjectId

**Example Request:**

```
DELETE /tasks/65a1b2c3d4e5f6g7h8i9j0k1
```

**Success Response (200):**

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

### 6. Get Task Statistics

**Endpoint:** `GET /tasks/stats`

**Description:** Get aggregated statistics of all tasks

**Example Request:**

```
GET /tasks/stats
```

**Success Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Task statistics retrieved successfully",
  "data": {
    "total": 25,
    "byStatus": [
      { "_id": "pending", "count": 8 },
      { "_id": "in-progress", "count": 10 },
      { "_id": "completed", "count": 6 },
      { "_id": "cancelled", "count": 1 }
    ],
    "byPriority": [
      { "_id": "low", "count": 5 },
      { "_id": "medium", "count": 10 },
      { "_id": "high", "count": 7 },
      { "_id": "urgent", "count": 3 }
    ]
  }
}
```

---

### 7. Search Tasks

**Endpoint:** `GET /tasks/search`

**Description:** Full-text search across task titles and descriptions

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | Yes | Search keyword |

**Example Request:**

```
GET /tasks/search?q=authentication
```

**Success Response (200):**

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Search completed successfully",
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Build authentication system",
      "description": "Implement JWT-based authentication",
      "status": "pending",
      "priority": "high"
    }
  ]
}
```

---

## 🔍 Query Parameters

### Pagination

```
?page=2&limit=20
```

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

### Filtering

```
?status=pending&priority=high
```

- `status`: pending | in-progress | completed | cancelled
- `priority`: low | medium | high | urgent

### Sorting

```
?sortBy=dueDate&order=asc
```

- `sortBy`: createdAt | updatedAt | dueDate | priority | title
- `order`: asc | desc

### Search

```
?search=keyword
```

- Searches in both title and description fields
- Case-insensitive

### Combined Example

```
GET /tasks?page=1&limit=10&status=pending&priority=high&sortBy=dueDate&order=asc&search=auth
```

---

## 📊 Status Codes

| Code | Meaning               | Description                      |
| ---- | --------------------- | -------------------------------- |
| 200  | OK                    | Request successful               |
| 201  | Created               | Resource created successfully    |
| 400  | Bad Request           | Validation error or invalid data |
| 404  | Not Found             | Resource not found               |
| 409  | Conflict              | Duplicate resource               |
| 500  | Internal Server Error | Server error                     |

---

## 📝 Field Validation

### Task Schema

| Field         | Type   | Required | Constraints                                      |
| ------------- | ------ | -------- | ------------------------------------------------ |
| `title`       | String | ✅ Yes   | 3-100 characters                                 |
| `description` | String | ✅ Yes   | 10-500 characters                                |
| `status`      | String | ❌ No    | Enum: pending, in-progress, completed, cancelled |
| `priority`    | String | ❌ No    | Enum: low, medium, high, urgent                  |
| `dueDate`     | Date   | ❌ No    | ISO 8601 format, must be future date             |
| `tags`        | Array  | ❌ No    | Array of strings                                 |

### Auto-Generated Fields

- `_id`: MongoDB ObjectId (auto-generated)
- `createdAt`: Timestamp (auto-generated)
- `updatedAt`: Timestamp (auto-updated)
- `isOverdue`: Virtual field (computed)

---

## 🧪 Testing Examples

### Using cURL

**Create Task:**

```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test task",
    "description": "This is a test task for API testing",
    "status": "pending",
    "priority": "medium"
  }'
```

**Get All Tasks:**

```bash
curl http://localhost:5000/api/v1/tasks
```

**Get Task by ID:**

```bash
curl http://localhost:5000/api/v1/tasks/65a1b2c3d4e5f6g7h8i9j0k1
```

**Update Task:**

```bash
curl -X PUT http://localhost:5000/api/v1/tasks/65a1b2c3d4e5f6g7h8i9j0k1 \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

**Delete Task:**

```bash
curl -X DELETE http://localhost:5000/api/v1/tasks/65a1b2c3d4e5f6g7h8i9j0k1
```

---

## 📚 Additional Notes

### Date Format

All dates use **ISO 8601** format:

```
YYYY-MM-DD
2026-02-20
```

### ObjectId Format

MongoDB ObjectIds are 24-character hexadecimal strings:

```
65a1b2c3d4e5f6g7h8i9j0k1
```

### Soft Delete

Tasks are soft-deleted by default (marked as deleted but not removed from database).

---

**For more information, see the main README.md file.**
