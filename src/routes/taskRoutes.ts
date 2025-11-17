import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { 
    getTasks, 
    createTask, 
    getTaskById, 
    updateTask, 
    deleteTask, 
    toggleTask 
} from '../controllers/taskController.js';

const router = Router();

// Protect all routes
router.use(protect);

// Task List and Creation
router.route('/')
    .get(getTasks)    // GET /tasks: List tasks with pagination, filtering, searching
    .post(createTask); // POST /tasks: Create a new task

// Single Task Operations
router.route('/:id')
    .get(getTaskById)   // GET /tasks/:id: Get a single task
    .patch(updateTask)  // PATCH /tasks/:id: Update a task
    .delete(deleteTask); // DELETE /tasks/:id: Delete a task

// Specific Toggle Endpoint
router.patch('/:id/toggle', toggleTask); // PATCH /tasks/:id/toggle

export default router;