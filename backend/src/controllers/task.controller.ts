import { Response, NextFunction } from 'express';
import taskService, { TaskStatus, Priority } from '../services/task.service';
import { AuthRequest } from '../types';

export class TaskController {
  async getTasks(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const {
        page, limit, status, priority, search, sortBy, sortOrder,
      } = req.query as Record<string, string>;

      const result = await taskService.getTasks(req.user!.id, {
        page: page ? parseInt(page) : 1,
        limit: limit ? Math.min(parseInt(limit), 100) : 10,
        status: status as TaskStatus | undefined,
        priority: priority as Priority | undefined,
        search,
        sortBy,
        sortOrder: sortOrder as 'asc' | 'desc' | undefined,
      });

      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  }

  async getTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.getTaskById(req.params.id, req.user!.id);
      res.status(200).json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  }

  async createTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.createTask(req.user!.id, req.body);
      res.status(201).json({ success: true, message: 'Task created', data: task });
    } catch (err) {
      next(err);
    }
  }

  async updateTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.updateTask(req.params.id, req.user!.id, req.body);
      res.status(200).json({ success: true, message: 'Task updated', data: task });
    } catch (err) {
      next(err);
    }
  }

  async deleteTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await taskService.deleteTask(req.params.id, req.user!.id);
      res.status(200).json({ success: true, message: 'Task deleted' });
    } catch (err) {
      next(err);
    }
  }

  async toggleTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskService.toggleTask(req.params.id, req.user!.id);
      res.status(200).json({ success: true, message: 'Task toggled', data: task });
    } catch (err) {
      next(err);
    }
  }
}

export default new TaskController();
