const Task = require('../models/task.model');

/**
 * Task Service Layer
 * Contains all business logic and database operations
 * Separated from controllers for better maintainability and testability
 */

class TaskService {
  /**
   * Create a new task
   * @param {Object} taskData - Task data from request body
   * @returns {Promise<Object>} Created task
   */
  async createTask(taskData) {
    const task = await Task.create(taskData);
    return task;
  }

  /**
   * Get all tasks with pagination, filtering, sorting, and search
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Tasks and metadata
   */
  async getAllTasks(options = {}) {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      search,
      sortBy = 'createdAt',
      order = 'desc',
    } = options;

    // Build filter object
    const filter = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (priority) {
      filter.priority = priority;
    }
    
    // Text search across title and description
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Calculate pagination
    const skip = (page - 1) * limit;
    
    // Sort order
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortOptions = { [sortBy]: sortOrder };

    // Execute query with pagination
    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(), // Convert to plain JavaScript objects for better performance
      Task.countDocuments(filter),
    ]);

    return {
      tasks,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
    };
  }

  /**
   * Get task by ID
   * @param {String} taskId - Task ID
   * @returns {Promise<Object>} Task object
   */
  async getTaskById(taskId) {
    const task = await Task.findById(taskId);
    return task;
  }

  /**
   * Update task by ID
   * @param {String} taskId - Task ID
   * @param {Object} updateData - Data to update
   * @returns {Promise<Object>} Updated task
   */
  async updateTask(taskId, updateData) {
    const task = await Task.findByIdAndUpdate(
      taskId,
      updateData,
      {
        new: true, // Return updated document
        runValidators: true, // Run schema validators
      }
    );
    return task;
  }

  /**
   * Delete task by ID (Hard delete)
   * @param {String} taskId - Task ID
   * @returns {Promise<Object>} Deleted task
   */
  async deleteTask(taskId) {
    const task = await Task.findByIdAndDelete(taskId);
    return task;
  }

  /**
   * Soft delete task by ID
   * @param {String} taskId - Task ID
   * @returns {Promise<Object>} Soft deleted task
   */
  async softDeleteTask(taskId) {
    const task = await Task.findByIdAndUpdate(
      taskId,
      { isDeleted: true },
      { new: true }
    );
    return task;
  }

  /**
   * Get task statistics
   * @returns {Promise<Object>} Statistics object
   */
  async getTaskStats() {
    const stats = await Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const priorityStats = await Task.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
        },
      },
    ]);

    const total = await Task.countDocuments();

    return {
      total,
      byStatus: stats,
      byPriority: priorityStats,
    };
  }

  /**
   * Search tasks by text
   * @param {String} searchTerm - Search term
   * @returns {Promise<Array>} Matching tasks
   */
  async searchTasks(searchTerm) {
    const tasks = await Task.find({
      $text: { $search: searchTerm },
    }).sort({ score: { $meta: 'textScore' } });
    
    return tasks;
  }
}

module.exports = new TaskService();
