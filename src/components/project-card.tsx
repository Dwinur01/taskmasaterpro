import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { Project, User } from "@/lib/types";
import { format } from 'date-fns';
import { Button } from "./ui/button";
import { MoreHorizontal } from "lucide-react";

type ProjectCardProps = {
    project: Project;
    taskCount: number;
    completedTaskCount: number;
    members: (User | undefined)[];
};

export default function ProjectCard({ project, taskCount, completedTaskCount, members }: ProjectCardProps) {
    const progress = taskCount > 0 ? (completedTaskCount / taskCount) * 100 : 0;

    const getStatusBadgeVariant = (status: Project['status']) => {
        switch (status) {
            case 'Active': return 'default';
            case 'On Hold': return 'secondary';
            case 'Completed': return 'outline';
            default: return 'default';
        }
    };

    return (
        <Card className="flex flex-col">
            {project.imageUrl && (
                <div className="relative aspect-video w-full">
                    <Image src={project.imageUrl} alt={project.name} layout="fill" className="rounded-t-lg object-cover" />
                </div>
            )}
            <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2">
                        <MoreHorizontal className="h-4 w-4"/>
                    </Button>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <Badge variant={getStatusBadgeVariant(project.status)}>{project.status}</Badge>
                    <span>Due: {format(new Date(project.dueDate), 'MMM dd, yyyy')}</span>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                <CardDescription className="mb-4 line-clamp-2">{project.description}</CardDescription>
                <div>
                    <div className="flex justify-between items-center mb-1 text-sm text-muted-foreground">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <div className="flex -space-x-2">
                    {members.slice(0, 3).map(member => (
                        member && (
                            <Avatar key={member.id} className="h-8 w-8 border-2 border-card">
                                <AvatarImage src={member.avatarUrl} alt={member.name} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        )
                    ))}
                    {members.length > 3 && (
                        <Avatar className="h-8 w-8 border-2 border-card">
                            <AvatarFallback>+{members.length - 3}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
                 <div className="text-sm text-muted-foreground">{completedTaskCount}/{taskCount} tasks</div>
            </CardFooter>
        </Card>
    );
}
