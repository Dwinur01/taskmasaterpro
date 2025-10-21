import PageHeader from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { getComments, getUsers, getTasks } from "@/lib/data";
import { formatDistanceToNow } from 'date-fns';

export default async function InboxPage() {
    const [comments, users, tasks] = await Promise.all([getComments(), getUsers(), getTasks()]);
    
    const activities = comments.map(comment => {
        const user = users.find(u => u.id === comment.userId);
        const task = tasks.find(t => t.id === comment.taskId);
        return { ...comment, user, task };
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <div>
            <PageHeader title="Team Inbox" description="Notifications, mentions, and comments all in one place." />
            <Card>
                <CardContent className="pt-6">
                    <ul className="space-y-6">
                        {activities.map(activity => (
                             <li key={activity.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={activity.user?.avatarUrl} />
                                    <AvatarFallback>{activity.user?.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm font-medium">{activity.user?.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                                        </p>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        Commented on task: <span className="font-medium text-primary">{activity.task?.title}</span>
                                    </p>
                                    <p className="mt-2 p-3 bg-background rounded-md text-sm">
                                        {activity.content}
                                    </p>
                                    <div className="mt-2">
                                        <Button variant="ghost" size="sm">Reply</Button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
