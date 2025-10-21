import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PomodoroTimer from "@/components/dashboard/pomodoro-timer";

import { getTasks, getProjects, getUsers, getComments } from "@/lib/data";

import { Task } from "@/lib/types";
import { format, formatDistanceToNow, isToday, isFuture } from "date-fns";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";
import { cookies } from "next/headers";


export default async function DashboardPage() {
  const [tasks, projects, users, comments] = await Promise.all([
    getTasks(),
    getProjects(),
    getUsers(),
    getComments(),
  ]);

  const userIdCookie = cookies().get('currentUserId');
  const currentUserId = userIdCookie ? parseInt(userIdCookie.value) : 1;

  const userTasks = tasks.filter(t => t.assigneeId === currentUserId) as Task[];
  const todaysFocusTasks = userTasks.filter(t => isToday(new Date(t.dueDate)) && t.status !== 'Done');
  const upcomingTasks = userTasks.filter(t => isFuture(new Date(t.dueDate)) && t.status !== 'Done').slice(0, 5);

  const activeProjects = projects.filter(p => p.status === 'Active');

  const recentActivity = comments.slice(0, 4).map(comment => {
    const user = users.find(u => u.id === comment.userId);
    const task = tasks.find(t => t.id === comment.taskId);
    return { ...comment, user, task };
  });

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="lg:col-span-2 grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Today's Focus</CardTitle>
            <CardDescription>Tasks due today that need your attention.</CardDescription>
          </CardHeader>
          <CardContent>
            {todaysFocusTasks.length > 0 ? (
                <ul className="space-y-3">
                {todaysFocusTasks.map(task => (
                    <li key={task.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                    <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted-foreground">{projects.find(p => p.id === task.projectId)?.name}</p>
                    </div>
                    <Badge variant={task.priority === 'High' ? 'destructive' : 'secondary'}>{task.priority}</Badge>
                    </li>
                ))}
                </ul>
            ) : (
                <p className="text-muted-foreground text-sm">No tasks due today. Great job!</p>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Upcoming</CardTitle>
            <CardDescription>A look at what's next on your plate.</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingTasks.length > 0 ? (
                <ul className="space-y-3">
                {upcomingTasks.map(task => (
                    <li key={task.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                     <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted-foreground">{projects.find(p => p.id === task.projectId)?.name}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">{format(new Date(task.dueDate), 'MMM d')}</span>
                    </li>
                ))}
                </ul>
            ) : (
                <p className="text-muted-foreground text-sm">No upcoming tasks. Maybe it's time to plan ahead?</p>
            )}
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-6">
        <PomodoroTimer />

        <Card>
          <CardHeader>
            <CardTitle>Project Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeProjects.map(project => {
              const projectTasks = tasks.filter(t => t.projectId === project.id);
              const completedTasks = projectTasks.filter(t => t.status === 'Done').length;
              const progress = projectTasks.length > 0 ? (completedTasks / projectTasks.length) * 100 : 0;
              return (
                <div key={project.id}>
                    <div className="flex justify-between items-center mb-1">
                        <Link href={`/projects`} passHref><span className="font-medium text-sm hover:underline cursor-pointer">{project.name}</span></Link>
                        <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                </div>
              )
            })}
             <Button variant="outline" className="w-full" asChild>
                <Link href="/projects">View All Projects <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

       <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Team Activity</CardTitle>
            <CardDescription>Latest comments and updates from your team.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentActivity.map(activity => (
                <li key={activity.id} className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={activity.user?.avatarUrl} />
                    <AvatarFallback>{activity.user?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user?.name}</span> commented on <span className="font-medium text-primary">{activity.task?.title}</span>
                    </p>
                    <div className="text-sm text-muted-foreground mt-1 border-l-2 pl-2">
                        "{activity.content}"
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <Link href="/inbox"><MessageSquare className="h-4 w-4" /></Link>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

    </div>
  );
}
