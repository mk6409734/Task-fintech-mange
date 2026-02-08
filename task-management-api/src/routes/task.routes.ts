import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import {
  createTaskValidation,
  updateTaskValidation,
  taskIdValidation,
  getTasksValidation,
} from '../validators/task.validator';

const router = Router();
const taskController = new TaskController();

// All task routes require authentication
router.use(authenticate);

/**
 * @route   GET /tasks
 * @desc    Get all tasks for the logged-in user with pagination, filtering, and search
 * @access  Private
 */
router.get(
  '/',
  validate(getTasksValidation),
  taskController.getTasks.bind(taskController)
);

/**
 * @route   POST /tasks
 * @desc    Create a new task
 * @access  Private
 */
router.post(
  '/',
  validate(createTaskValidation),
  taskController.createTask.bind(taskController)
);

/**
 * @route   GET /tasks/:id
 * @desc    Get a single task by ID
 * @access  Private
 */
router.get(
  '/:id',
  validate(taskIdValidation),
  taskController.getTaskById.bind(taskController)
);

/**
 * @route   PATCH /tasks/:id
 * @desc    Update a task
 * @access  Private
 */
router.patch(
  '/:id',
  validate(updateTaskValidation),
  taskController.updateTask.bind(taskController)
);

/**
 * @route   DELETE /tasks/:id
 * @desc    Delete a task
 * @access  Private
 */
router.delete(
  '/:id',
  validate(taskIdValidation),
  taskController.deleteTask.bind(taskController)
);

/**
 * @route   POST /tasks/:id/toggle
 * @desc    Toggle task status (pending -> in-progress -> completed -> pending)
 * @access  Private
 */
router.post(
  '/:id/toggle',
  validate(taskIdValidation),
  taskController.toggleTaskStatus.bind(taskController)
);

export default router;
