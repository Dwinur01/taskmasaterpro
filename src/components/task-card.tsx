import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Task, User, Tag, Project } from "@/lib/types";
import { format } from 'date-fns';
import { Calendar, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";


type TaskCardProps = {
    task: Task;
    assignee?: User;
    project?: Project;
    tags: (Tag | undefined)[];
    onDeleteTask: (taskId: number) => void;
};

export default function TaskCard({ task, assignee, project, tags, onDeleteTask }: TaskCardProps) {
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
                    <h3 className="font-semibold leading-tight pr-2">{task.title}</h3>
                     <AlertDialog>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-7 w-7 -mt-2 -mr-2 flex-shrink-0">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                    <Edit className="mr-2 h-4 w-4" />
                                    <span>Edit</span>
                                </DropdownMenuItem>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        <span>Delete</span>
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the task
                                "{task.title}".
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => onDeleteTask(task.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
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
