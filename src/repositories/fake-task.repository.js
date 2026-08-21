import { TaskRepositoryInterface } from './task.repository.interface.js';
import { TaskEntity } from '../entities/task.entity.js';

export class FakeTaskRepository extends TaskRepositoryInterface {
  constructor() {

    super();
    this.tasks = [
      new TaskEntity({
        id: '1',
        title: 'Mempelajari Express.js',
        description: 'Materi dasar routing dan middleware',
        status: 'COMPLETED',
        priority: 'HIGH'
      })
    ];
  }

  async findAll() {
    return this.tasks;
  }

  async findById(id) {
    const task = this.tasks.find(t => t.id === id);
    return task || null;
  }

  async create(taskEntity) {
    this.tasks.push(taskEntity);
    return taskEntity;
  }

  async update(id, taskData) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    const updatedEntity = new TaskEntity({
      ...this.tasks[index],
      ...taskData,
      updated_at: new Date()
    });

    this.tasks[index] = updatedEntity;
    return updatedEntity;
  }

  async delete(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    return true;
  }
}
