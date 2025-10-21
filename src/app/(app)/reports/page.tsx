
import { getTasks, getProjects } from "@/lib/data";
import ReportsPageClient from './page-client';

export default async function ReportsPage() {
  const tasks = await getTasks();
  const projects = await getProjects();
  
  return <ReportsPageClient tasks={tasks} projects={projects} />;
}
