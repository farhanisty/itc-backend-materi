export class TaskController {
  constructor(taskService) {
    this.taskService = taskService;
  }

  getAll = async (req, res, next) => {
    try {
      const tasks = await this.taskService.getAllTasks();
      return res.status(200).json({
        status: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const task = await this.taskService.getTaskById(id);
      return res.status(200).json({
        status: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const newTask = await this.taskService.createTask(req.body);
      return res.status(201).json({
        status: true,
        data: newTask
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const { id } = req.params;
      const updatedTask = await this.taskService.updateTask(id, req.body);
      return res.status(200).json({
        status: true,
        data: updatedTask
      });
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updatedTask = await this.taskService.updateTaskStatus(id, status);
      return res.status(200).json({
        status: true,
        data: updatedTask
      });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req, res, next) => {
    try {
      const { id } = req.params;
      await this.taskService.deleteTask(id);

      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
