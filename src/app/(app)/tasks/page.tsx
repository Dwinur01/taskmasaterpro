import { getTasks, getUsers, getTags, getProjects } from '@/lib/data';
import TasksPageClient from './page-client';

export default async function TasksPage() {
  const tasks = await getTasks();
  const users = await getUsers();
  const tags = await getTags();
  const projects = await getProjects();
  
  return <TasksPageClient tasks={tasks} users={users} tags={tags} projects={projects} />;
}
