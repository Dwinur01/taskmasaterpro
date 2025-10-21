'use client';

import React, { useState } from 'react';
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle, List, LayoutGrid } from "lucide-react";
import ProjectCard from "@/components/project-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import initialProjectsData from "@/data/projects.json";
import tasksData from "@/data/tasks.json";
import usersData from "@/data/users.json";

import { Project } from '@/lib/types';

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>(initialProjectsData as Project[]);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newProject, setNewProject] = useState<Partial<Project>>({
        name: '',
        description: '',
    });

    const handleAddProject = () => {
        if (!newProject.name) return; // Basic validation

        const finalProject: Project = {
            id: projects.length + 1,
            name: newProject.name || 'Untitled Project',
            description: newProject.description || '',
            status: 'Active',
            ownerId: 1, // Mock current user
            members: [1],
            dueDate: new Date().toISOString(),
            imageUrl: `https://picsum.photos/seed/proj${projects.length + 1}/600/400`,
        };

        setProjects(prevProjects => [...prevProjects, finalProject]);
        setIsAddDialogOpen(false);
        setNewProject({ name: '', description: '' });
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
                    const projectTasks = tasksData.filter(task => task.projectId === project.id);
                    const completedTasksCount = projectTasks.filter(task => task.status === 'Done').length;
                    const members = project.members.map(memberId => 
                        usersData.find(user => user.id === memberId)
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
                        <Button onClick={handleAddProject}>Add Project</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
