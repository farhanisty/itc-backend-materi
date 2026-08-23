import prisma from '../config/prisma.js';
import { TaskEntity } from '../entities/task.entity.js';

export class TaskRepositoryInterface {
  async findAll() {
    const allTasks = await prisma.task.findMany();
    const allTaskEntities = allTasks.map(task => new TaskEntity(task))
    return allTaskEntities
    
  }

  async findById(id) {
    const allTasks = await prisma.task.findUnique({
      where: { id }
    });
    return new TaskEntity(allTasks);

  }

  async create(taskEntity) {
    const newTask  = await prisma.task.create({ data: taskEntity });
    const taskEntityClass = new TaskEntity(newTask)
    return taskEntityClass;

  }

  async update(id, taskData) {

    const allTasks = await prisma.task.update({
      where: { id },
      data: taskData
    });
    return new TaskEntity(allTasks);


  }

  async delete(id) {
    const deleteTask = await prisma.task.delete({
      where: { id },
    });
    return true;

  }
}
