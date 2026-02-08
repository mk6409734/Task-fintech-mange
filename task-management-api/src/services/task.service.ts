import { prisma } from '../config/database';
import { NotFoundError, ForbiddenError } from '../utils/errors';
import { Task } from '@prisma/client';

interface CreateTaskInput {
  title: string;
  description?: string;
  status?: string;
  userId: string;
}

interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: string;
}

interface GetTasksQuery {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}

interface PaginatedTasks {
  tasks: Task[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class TaskService {
  async createTask(data: CreateTaskInput): Promise<Task> {
    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status || 'pending',
        userId: data.userId,
      },
    });

    return task;
  }

  async getTasks(userId: string, query: GetTasksQuery): Promise<PaginatedTasks> {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = { userId };

    if (query.status) {
      where.status = query.status;
    }

    if (query.search) {
      where.title = {
        contains: query.search,
        mode: 'insensitive',
      };
    }

    // Get total count for pagination
    const total = await prisma.task.count({ where });

    // Get tasks
    const tasks = await prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getTaskById(taskId: string, userId: string): Promise<Task> {
    const task = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundError('Task not found');
    }

    if (task.userId !== userId) {
      throw new ForbiddenError('You do not have permission to access this task');
    }

    return task;
  }

  async updateTask(
    taskId: string,
    userId: string,
    data: UpdateTaskInput
  ): Promise<Task> {
    // Verify task exists and belongs to user
    await this.getTaskById(taskId, userId);

    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status && { status: data.status }),
      },
    });

    return task;
  }

  async deleteTask(taskId: string, userId: string): Promise<void> {
    // Verify task exists and belongs to user
    await this.getTaskById(taskId, userId);

    await prisma.task.delete({
      where: { id: taskId },
    });
  }

  async toggleTaskStatus(taskId: string, userId: string): Promise<Task> {
    const task = await this.getTaskById(taskId, userId);

    // Toggle status logic
    let newStatus: string;
    if (task.status === 'completed') {
      newStatus = 'pending';
    } else if (task.status === 'pending') {
      newStatus = 'in-progress';
    } else {
      newStatus = 'completed';
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus },
    });

    return updatedTask;
  }
}
