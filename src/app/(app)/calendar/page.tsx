
import { getTasks } from '@/lib/data';
import CalendarPageClient from './page-client';

export default async function CalendarPage() {
  const tasks = await getTasks();
  
  return <CalendarPageClient tasks={tasks} />;
}
