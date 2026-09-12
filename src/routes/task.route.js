import { Router } from 'express';
import { FakeTaskRepository } from '../repositories/fake-task.repository.js';
import { TaskService } from '../services/task.service.js';
import { TaskController } from '../controllers/task.controller.js';
import { validateTask, validateUpdateStatus } from '../middlewares/validator.middleware.js';
import { TaskRepositoryInterface } from '../repositories/task.repository.interface.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

const taskRepository = new TaskRepositoryInterface();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

router.use(authenticateToken);

// GET /api/task - Ambil semua task
router.get('/', taskController.getAll);

// POST /api/task - Buat task baru (dengan middleware validasi)
router.post('/', validateTask, taskController.create);

// GET /api/task/:id - Ambil detail 1 task berdasarkan ID
router.get('/:id', taskController.getById);

// PUT /api/task/:id - Edit task (dengan middleware validasi)
router.put('/:id', validateTask, taskController.update);

// PUT /api/task/:id/status - Update status task saja (dengan middleware validasi)
router.put('/:id/status', validateUpdateStatus, taskController.updateStatus);

// DELETE /api/task/:id - Hapus task berdasarkan ID
router.delete('/:id', taskController.delete);

export default router;
