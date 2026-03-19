import prisma from '../utils/prisma';
import { PaginatedResponse } from '../types';

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: string;
}

export interface TaskQueryParams {
  page?: number;
  limit?: number;
  status?: TaskStatus;
  priority?: Priority;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export class TaskService {
  async getTasks(userId: string, params: TaskQueryParams): Promise<PaginatedResponse<unknown>> {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = params;

    const skip = (page - 1) * limit;

    const where = {
      userId,
      ...(status && { status }),
      ...(priority && { priority }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
        ],
      }),
    };

    const validSortFields = ['createdAt', 'updatedAt', 'title', 'status', 'priority', 'dueDate'];
    const orderByField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [orderByField]: sortOrder },
      }),
      prisma.task.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: tasks,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }

  async getTaskById(id: string, userId: string) {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      const error = new Error('Task not found') as Error & { statusCode: number };
      error.statusCode = 404;
      throw error;
    }

    return task;
  }

  async createTask(userId: string, dto: CreateTaskDto) {
    return prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status || 'PENDING',
        priority: dto.priority || 'MEDIUM',
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
        userId,
      },
    });
  }

  async updateTask(id: string, userId: string, dto: UpdateTaskDto) {
    const task = await prisma.task.findFirst({ where: { id, userId } });

    if (!task) {
      const error = new Error('Task not found') as Error & { statusCode: number };
      error.statusCode = 404;
      throw error;
    }

    return prisma.task.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.status !== undefined && { status: dto.status }),
        ...(dto.priority !== undefined && { priority: dto.priority }),
        ...(dto.dueDate !== undefined && { dueDate: dto.dueDate ? new Date(dto.dueDate) : null }),
      },
    });
  }

  async deleteTask(id: string, userId: string): Promise<void> {
    const task = await prisma.task.findFirst({ where: { id, userId } });

    if (!task) {
      const error = new Error('Task not found') as Error & { statusCode: number };
      error.statusCode = 404;
      throw error;
    }

    await prisma.task.delete({ where: { id } });
  }

  async toggleTask(id: string, userId: string) {
    const task = await prisma.task.findFirst({ where: { id, userId } });

    if (!task) {
      const error = new Error('Task not found') as Error & { statusCode: number };
      error.statusCode = 404;
      throw error;
    }

    const newStatus: TaskStatus =
      task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';

    return prisma.task.update({
      where: { id },
      data: { status: newStatus },
    });
  }
}

export default new TaskService();
