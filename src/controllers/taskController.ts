import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Task status validation check
const allowedStatuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];

/**
 * @route GET /tasks
 * @description 
 */
export const getTasks = async (req: Request, res: Response) => {
    const userId = req.userId;

    const { page = '1', limit = '10', status, search } = req.query;

    const pageNumber = parseInt(page as string);
    const limitNumber = parseInt(limit as string);

    // Pagination Calculation
    const skip = (pageNumber - 1) * limitNumber;

    // Filtering & Searching Conditions
    const where: any = {
        userId: userId,
    };

    if (status && typeof status === 'string' && allowedStatuses.includes(status.toUpperCase())) {
        where.status = status.toUpperCase();
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
        // Title searching
        where.title = {
            contains: search.trim(),
            mode: 'insensitive',
        };
    }

    try {
        const tasks = await prisma.task.findMany({
            where: where,
            skip: skip,
            take: limitNumber,
            orderBy: { createdAt: 'desc' },
        });

        const totalTasks = await prisma.task.count({ where: where });

        res.status(200).json({
            data: tasks,
            pagination: {
                total: totalTasks,
                page: pageNumber,
                limit: limitNumber,
                totalPages: Math.ceil(totalTasks / limitNumber),
            },
        });

    } catch (error) {
        console.error('Get Tasks Error:', error);
        res.status(500).json({ error: 'Server error while fetching tasks.' });
    }
};

/**
 * @route POST /tasks
 * @description
 */
export const createTask = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Task title is required.' });
    }

    try {
        const newTask = await prisma.task.create({
            data: {
                title,
                description,
                userId,
            },
        });

        // 201 Created
        res.status(201).json(newTask);

    } catch (error) {
        console.error('Create Task Error:', error);
        res.status(500).json({ error: 'Server error while creating task.' });
    }
};

/**
 * @route GET /tasks/:id
 * @description
 */
export const getTaskById = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ error: 'Task ID is required.' });
    }
    try {
        const task = await prisma.task.findUnique({
            where: {
                id,
                userId,
            },
        });

        if (!task) {
            // 404 Not Found
            return res.status(404).json({ error: 'Task not found or does not belong to the user.' });
        }

        res.status(200).json(task);

    } catch (error) {
        console.error('Get Task By ID Error:', error);
        res.status(500).json({ error: 'Server error while fetching task.' });
    }
};

/**
 * @route PATCH /tasks/:id
 * @description
 */
export const updateTask = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { id } = req.params;
    const { title, description, status } = req.body;

    if (!id) {
        return res.status(400).json({ error: 'Task ID is required for update.' });
    }

    // Status Validation
    if (status && !allowedStatuses.includes(status.toUpperCase())) {
        return res.status(400).json({ error: `Invalid status. Must be one of: ${allowedStatuses.join(', ')}` });
    }

    // Title/Description/Status
    if (!title && !description && !status) {
        return res.status(400).json({ error: 'At least one field (title, description, or status) is required for update.' });
    }


    try {
        const existingTask = await prisma.task.findUnique({
            where: { id, userId },
        });

        if (!existingTask) {
            return res.status(404).json({ error: 'Task not found or does not belong to the user.' });
        }

        const updatedTask = await prisma.task.update({
            where: { id },
            data: {
                title,
                description,
                status: status ? status.toUpperCase() : undefined,
            },
        });

        res.status(200).json(updatedTask);

    } catch (error) {
        console.error('Update Task Error:', error);
        res.status(500).json({ error: 'Server error while updating task.' });
    }
};

/**
 * @route DELETE /tasks/:id
 * @description
 */
export const deleteTask = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ error: 'Task ID is required for deletion.' });
    }
    try {
        const existingTask = await prisma.task.findUnique({
            where: { id, userId },
        });

        if (!existingTask) {
            return res.status(404).json({ error: 'Task not found or does not belong to the user.' });
        }

        await prisma.task.delete({
            where: { id },
        });

        // 204 No Content: Deletion successful
        res.status(204).send();

    } catch (error) {
        console.error('Delete Task Error:', error);
        res.status(500).json({ error: 'Server error while deleting task.' });
    }
};

/**
 * @route PATCH /tasks/:id/toggle
 * @description
 */
export const toggleTask = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ error: 'Task ID is required for toggling.' });
    }

    try {
        const existingTask = await prisma.task.findUnique({
            where: { id, userId },
        });

        if (!existingTask) {
            return res.status(404).json({ error: 'Task not found or does not belong to the user.' });
        }
        const newStatus = existingTask.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';

        const updatedTask = await prisma.task.update({
            where: { id },
            data: {
                status: newStatus,
            },
        });

        res.status(200).json(updatedTask);

    } catch (error) {
        console.error('Toggle Task Error:', error);
        res.status(500).json({ error: 'Server error while toggling task status.' });
    }
};