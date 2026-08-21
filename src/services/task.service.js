import { TaskEntity } from '../entities/task.entity.js';
import { randomUUID } from 'node:crypto';

export class TaskService {
  /**
   * @param {import('../interfaces/task.repository.interface.js').TaskRepositoryInterface} taskRepository
   */
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  async getAllTasks() {
    const tasks = await this.taskRepository.findAll();
    // Mengubah setiap instance TaskEntity menjadi format plain Object/JSON
    return tasks.map(task => task.toJSON());
  }

  async getTaskById(id) {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      const error = new Error(`Task with id ${id} not found`);
      error.statusCode = 404;
      throw error;
    }
    return task.toJSON();
  }

  async createTask(dto) {
    // Instansiasi Data Class / Entity baru dengan ID acak
    const taskEntity = new TaskEntity({
      id: randomUUID(),
      title: dto.title,
      description: dto.description,
      status: dto.status,       // Otomatis menjadi 'PENDING' jika undefined
      priority: dto.priority,   // Otomatis menjadi 'MEDIUM' jika undefined
      due_date: dto.due_date
    });

    const createdTask = await this.taskRepository.create(taskEntity);
    return createdTask.toJSON();
  }

  async updateTask(id, dto) {
    // 1. Pastikan task ada terlebih dahulu (melempar error 404 jika tidak ada)
    await this.getTaskById(id);

    // 2. Lakukan update via repository
    const updatedTask = await this.taskRepository.update(id, {
      title: dto.title,
      description: dto.description,
      status: dto.status,
      priority: dto.priority,
      due_date: dto.due_date
    });

    return updatedTask.toJSON();
  }

  async updateTaskStatus(id, status) {
    // 1. Pastikan task ada terlebih dahulu
    await this.getTaskById(id);

    // 2. Lakukan update parsial khusus field status
    const updatedTask = await this.taskRepository.update(id, { status });
    return updatedTask.toJSON();
  }

  async deleteTask(id) {
    // 1. Pastikan task ada terlebih dahulu
    await this.getTaskById(id);

    // 2. Hapus data dari repository
    await this.taskRepository.delete(id);
    return true;
  }
}
