import { TaskEntity } from '../entities/task.entity.js';
import { randomUUID } from 'node:crypto';

export class TaskService {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  async getAllTasks(userId) {
    const tasks = await this.taskRepository.findAllByUserId(userId);
    return tasks.map(task => task.toJSON());
  }

  async getTaskById(id, userId) {
    const task = await this.taskRepository.findByIdAndUserId(id, userId);
    if (!task) {
      const error = new Error(`Task with id ${id} not found`);
      error.statusCode = 404;
      throw error;
    }
    return task.toJSON();
  }

  async createTask(userId, dto = {}) {
    const taskEntity = new TaskEntity({
      id: randomUUID(),
      userId: userId,
      title: dto.title,
      description: dto.description,
      status: dto.status,
      priority: dto.priority,
      dueDate: dto.due_date ? new Date(dto.due_date) : null
    });

    const created = await this.taskRepository.create(taskEntity);
    return created.toJSON();
  }

  async updateTask(id, userId, dto = {}) {
    // Pastikan task milik user ada
    await this.getTaskById(id, userId);

    const updated = await this.taskRepository.update(id, userId, {
      title: dto.title,
      description: dto.description,
      status: dto.status,
      priority: dto.priority,
      due_date: dto.due_date ? new Date(dto.due_date) : undefined
    });

    return updated.toJSON();
  }

  async deleteTask(id, userId) {
    // Pastikan task milik user ada sebelum dihapus
    await this.getTaskById(id, userId);
    await this.taskRepository.delete(id, userId);
    return true;
  }
}
