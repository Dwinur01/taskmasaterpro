import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Task, User, Tag, Project } from "@/lib/types";
import { format } from 'date-fns';
import { Calendar, MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";

type TaskCardProps = {
    task: Task;
    assignee?: User;
    project?: Project;
    tags: (Tag | undefined)[];
};

export default function TaskCard({ task, assignee, project, tags }: TaskCardProps) {
    const getPriorityBadgeVariant = (priority: Task['priority']) => {
        switch (priority) {
            case 'High': return 'destructive';
            case 'Medium': return 'secondary';
            case 'Low': return 'outline';
            default: return 'default';
        }
    };

    return (
        <Card className="hover:shadow-md transition-shadow duration-200 cursor-grab">
            <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                    <h3 className="font-semibold leading-tight">{task.title}</h3>
                    <Button variant="ghost" size="icon" className="h-7 w-7 -mt-2 -mr-2 flex-shrink-0">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </div>
                
                {project && <p className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md inline-block">{project.name}</p>}
                
                <div className="flex flex-wrap gap-1">
                    {tags.map(tag => tag && (
                        <Badge key={tag.id} variant="outline" style={{ borderColor: tag.color, color: tag.color }} className="text-xs">
                            {tag.name}
                        </Badge>
                    ))}
                </div>

                <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        {assignee ? (
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
                                <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        ) : (
                            <div className="h-6 w-6 rounded-full bg-muted border-2 border-dashed"></div>
                        )}
                        <Badge variant={getPriorityBadgeVariant(task.priority)}>{task.priority}</Badge>
                    </div>
                    <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4"/>
                        <span>{format(new Date(task.dueDate), 'MMM d')}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
