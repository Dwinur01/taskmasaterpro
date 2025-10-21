'use server';

import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { User } from '@/lib/types';
import { cookies } from 'next/headers';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'users.json');

async function readUsers(): Promise<User[]> {
    try {
        const fileData = await fs.readFile(dataFilePath, 'utf-8');
        return JSON.parse(fileData);
    } catch (error) {
        return [];
    }
}

async function writeUsers(users: User[]): Promise<void> {
    await fs.writeFile(dataFilePath, JSON.stringify(users, null, 2));
}

export async function registerUser(newUserData: Pick<User, 'name' | 'email'>) {
    try {
        const users = await readUsers();
        
        if (users.some(user => user.email === newUserData.email)) {
            return { error: 'An account with this email already exists.' };
        }

        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

        const avatarPlaceholder = PlaceHolderImages.find(img => img.id.startsWith('user-avatar'));

        const newUser: User = {
            id: newId,
            name: newUserData.name,
            email: newUserData.email,
            jobTitle: 'New User',
            organization: 'Innovate Inc.',
            avatarUrl: avatarPlaceholder ? avatarPlaceholder.imageUrl : `https://picsum.photos/seed/avatar${newId}/40/40`,
        };

        users.push(newUser);
        await writeUsers(users);

        cookies().set('auth', 'true', { path: '/', maxAge: 3600 });
        cookies().set('currentUserId', newId.toString(), { path: '/', maxAge: 3600 });
        
        revalidatePath('/');

        return { success: true };
    } catch (error: any) {
        return { error: 'Failed to register user.' };
    }
}
