import 'server-only';
import fs from 'fs/promises';
import path from 'path';
import { Project, Task, User, Tag, Comment } from './types';

async function readJsonFile<T>(fileName: string): Promise<T> {
  const filePath = path.join(process.cwd(), 'src', 'data', fileName);
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  } catch (error) {
    console.error(`Error reading or parsing ${fileName}:`, error);
    // Depending on the use case, you might want to return a default value
    // or rethrow the error. For this app, we'll return an empty array for lists.
    return [] as T;
  }
}

export async function getProjects(): Promise<Project[]> {
  return readJsonFile<Project[]>('projects.json');
}

export async function getTasks(): Promise<Task[]> {
  return readJsonFile<Task[]>('tasks.json');
}

export async function getUsers(): Promise<User[]> {
  return readJsonFile<User[]>('users.json');
}

export async function getTags(): Promise<Tag[]> {
  return readJsonFile<Tag[]>('tags.json');
}

export async function getComments(): Promise<Comment[]> {
  return readJsonFile<Comment[]>('comments.json');
}
