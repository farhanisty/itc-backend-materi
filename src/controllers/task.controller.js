export class TaskController {
  constructor(taskService) {
    this.taskService = taskService;
  }

  getAll = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const tasks = await this.taskService.getAllTasks(userId);
      return res.status(200).json({
        status: true,
        total: tasks.length,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const task = await this.taskService.getTaskById(id, userId);
      return res.status(200).json({ status: true, data: task });
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const newTask = await this.taskService.createTask(userId, req.body);
      return res.status(201).json({ status: true, data: newTask });
    } catch (error) {
      next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const updatedTask = await this.taskService.updateTask(id, userId, req.body);
      return res.status(200).json({ status: true, data: updatedTask });
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const { status } = req.body;
      const updatedTask = await this.taskService.updateTask(id, userId, { status });
      return res.status(200).json({ status: true, data: updatedTask });
    } catch (error) {
      next(error);
    }
  }

  delete = async (req, res, next) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      await this.taskService.deleteTask(id, userId);
      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
