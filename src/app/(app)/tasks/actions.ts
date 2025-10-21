'use server';

import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { Task } from '@/lib/types';
import { cookies } from 'next/headers';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'tasks.json');

async function readTasks(): Promise<Task[]> {
    try {
        const fileData = await fs.readFile(dataFilePath, 'utf-8');
        return JSON.parse(fileData);
    } catch (error) {
        return [];
    }
}

async function writeTasks(tasks: Task[]): Promise<void> {
    await fs.writeFile(dataFilePath, JSON.stringify(tasks, null, 2));
}

export async function addTask(newTaskData: Partial<Task>) {
    try {
        const userIdCookie = cookies().get('currentUserId');
        const currentUserId = userIdCookie ? parseInt(userIdCookie.value) : 1;

        const tasks = await readTasks();
        const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
        
        const finalTask: Task = {
            id: newId,
            title: newTaskData.title || 'Untitled Task',
            description: newTaskData.description || '',
            projectId: newTaskData.projectId!,
            assigneeId: currentUserId,
            dueDate: new Date().toISOString(),
            priority: newTaskData.priority || 'Medium',
            status: newTaskData.status || 'To Do',
            tags: newTaskData.tags || [],
        };
        
        tasks.push(finalTask);
        await writeTasks(tasks);

        revalidatePath('/tasks');
        revalidatePath('/dashboard'); 

        return { success: true };
    } catch (error: any) {
        return { error: 'Failed to add task.' };
    }
}

export async function deleteTask(taskId: number) {
    try {
        let tasks = await readTasks();
        tasks = tasks.filter(task => task.id !== taskId);
        await writeTasks(tasks);

        revalidatePath('/tasks');
        revalidatePath('/dashboard');

        return { success: true };
    } catch (error: any) {
        return { error: 'Failed to delete task.' };
    }
}
