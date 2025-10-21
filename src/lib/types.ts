export type User = {
  id: number;
  name: string;
  email: string;
  jobTitle?: string;
  organization?: string;
  avatarUrl?: string;
};

export type Project = {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'On Hold' | 'Completed';
  ownerId: number;
  members: number[];
  dueDate: string;
  imageUrl?: string;
};

export type Task = {
  id: number;
  title: string;
  description: string;
  projectId: number;
  assigneeId: number | null;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Backlog' | 'To Do' | 'In Progress' | 'In Review' | 'Done';
  tags: number[];
};

export type Tag = {
  id: number;
  name: string;
  color: string;
  ownerId: number;
};

export type Comment = {
  id: number;
  content: string;
  userId: number;
  taskId: number;
  timestamp: string;
};
