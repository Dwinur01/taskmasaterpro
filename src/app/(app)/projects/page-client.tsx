'use client';

import React, { useState, useTransition } from 'react';
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle, List, LayoutGrid } from "lucide-react";
import ProjectCard from "@/components/project-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import { Project, Task, User } from '@/lib/types';
import { addProject } from './actions';
import { useToast } from '@/hooks/use-toast';

type ProjectsPageProps = {
    projects: Project[];
    tasks: Task[];
    users: User[];
}

export default function ProjectsPageClient({ projects, tasks, users }: ProjectsPageProps) {
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newProject, setNewProject] = useState<Partial<Project>>({
        name: '',
        description: '',
    });
    
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    const handleAddProject = () => {
        if (!newProject.name) {
             toast({
                variant: "destructive",
                title: "Validation Error",
                description: "Project name is required.",
            });
            return;
        }

        startTransition(async () => {
            const result = await addProject(newProject);
            if (result.error) {
                 toast({
                    variant: "destructive",
                    title: "Error adding project",
                    description: result.error,
                });
            } else {
                 toast({
                    title: "Project Added",
                    description: `${newProject.name} has been successfully added.`,
                });
                setIsAddDialogOpen(false);
                setNewProject({ name: '', description: '' });
            }
        });
    };

    return (
        <div>
            <PageHeader title="Projects" description="An overview of all your projects.">
                <div className="flex items-center space-x-1 rounded-lg bg-card p-1">
                    <Button variant="ghost" size="sm" className="bg-background text-foreground shadow-sm">
                        <LayoutGrid className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                        <List className="h-4 w-4" />
                    </Button>
                </div>
                <Button onClick={() => setIsAddDialogOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Project
                </Button>
            </PageHeader>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map(project => {
                    const projectTasks = tasks.filter(task => task.projectId === project.id);
                    const completedTasksCount = projectTasks.filter(task => task.status === 'Done').length;
                    const members = project.members.map(memberId => 
                        users.find(user => user.id === memberId)
                    ).filter(Boolean);

                    return (
                        <ProjectCard 
                            key={project.id}
                            project={project}
                            taskCount={projectTasks.length}
                            completedTaskCount={completedTasksCount}
                            members={members as any}
                        />
                    );
                })}
            </div>

            {/* Add Project Dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add a new project</DialogTitle>
                        <DialogDescription>Fill in the details below to create a new project.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">Name</Label>
                            <Input 
                                id="name" 
                                value={newProject.name} 
                                onChange={(e) => setNewProject({...newProject, name: e.target.value})} 
                                className="col-span-3"
                                placeholder="e.g. Q4 Marketing Campaign" 
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="description" className="text-right">Description</Label>
                            <Textarea 
                                id="description" 
                                value={newProject.description}
                                onChange={(e) => setNewProject({...newProject, description: e.target.value})} 
                                className="col-span-3"
                                placeholder="Add a short description of the project..."
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddProject} disabled={isPending}>
                            {isPending ? 'Adding...' : 'Add Project'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
