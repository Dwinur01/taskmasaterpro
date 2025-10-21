'use server';

import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { Project } from '@/lib/types';
import { cookies } from 'next/headers';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'projects.json');

async function readProjects(): Promise<Project[]> {
    try {
        const fileData = await fs.readFile(dataFilePath, 'utf-8');
        return JSON.parse(fileData);
    } catch (error) {
        return [];
    }
}

async function writeProjects(projects: Project[]): Promise<void> {
    await fs.writeFile(dataFilePath, JSON.stringify(projects, null, 2));
}

export async function addProject(newProjectData: Partial<Project>) {
    try {
        const userIdCookie = cookies().get('currentUserId');
        const currentUserId = userIdCookie ? parseInt(userIdCookie.value) : 1;

        const projects = await readProjects();
        const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;

        const finalProject: Project = {
            id: newId,
            name: newProjectData.name || 'Untitled Project',
            description: newProjectData.description || '',
            status: 'Active',
            ownerId: currentUserId,
            members: [currentUserId],
            dueDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString(),
            imageUrl: `https://picsum.photos/seed/proj${newId}/600/400`,
        };

        projects.push(finalProject);
        await writeProjects(projects);

        revalidatePath('/projects');
        revalidatePath('/dashboard');

        return { success: true };
    } catch (error: any) {
        return { error: 'Failed to add project.' };
    }
}
