import { getProjects, getTasks, getUsers } from '@/lib/data';
import ProjectsPageClient from './page-client';

export default async function ProjectsPage() {
  const projects = await getProjects();
  const tasks = await getTasks();
  const users = await getUsers();
  
  return <ProjectsPageClient projects={projects} tasks={tasks} users={users} />;
}
