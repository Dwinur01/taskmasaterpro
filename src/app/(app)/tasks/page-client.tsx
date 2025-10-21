'use client';

import React, { useState, useTransition } from 'react';
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import TaskCard from "@/components/task-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

import { Task, User, Tag, Project } from "@/lib/types";
import { addTask, deleteTask } from './actions';
import { useToast } from '@/hooks/use-toast';

const KANBAN_COLUMNS: Task['status'][] = ['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'];

type TasksPageProps = {
    tasks: Task[];
    users: User[];
    tags: Tag[];
    projects: Project[];
}

export default function TasksPageClient({ tasks, users, tags, projects }: TasksPageProps) {
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newTask, setNewTask] = useState<Partial<Task>>({
        title: '',
        description: '',
        projectId: projects[0]?.id,
        priority: 'Medium',
        status: 'To Do',
        tags: []
    });
    
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();

    const handleAddTask = () => {
        if (!newTask.title || !newTask.projectId) {
            toast({
                variant: "destructive",
                title: "Validation Error",
                description: "Task title and project are required.",
            });
            return;
        }

        startTransition(async () => {
            const result = await addTask(newTask);
            if (result.error) {
                toast({
                    variant: "destructive",
                    title: "Error adding task",
                    description: result.error,
                });
            } else {
                toast({
                    title: "Task Added",
                    description: `${newTask.title} has been successfully added.`,
                });
                setIsAddDialogOpen(false);
                setNewTask({ title: '', description: '', projectId: projects[0]?.id, priority: 'Medium', status: 'To Do', tags: [] });
            }
        });
    };

    const handleDeleteTask = (taskId: number) => {
         startTransition(async () => {
            const result = await deleteTask(taskId);
             if (result.error) {
                toast({
                    variant: "destructive",
                    title: "Error deleting task",
                    description: result.error,
                });
            } else {
                toast({
                    title: "Task Deleted",
                    description: "The task has been successfully deleted.",
                });
            }
        });
    };

    const columns = KANBAN_COLUMNS.map(status => ({
        status,
        tasks: tasks.filter(task => task.status === status)
    }));

    return (
        <div className="flex flex-col h-full">
            <PageHeader title="My Tasks" description="Drag and drop tasks to change their status.">
                <Button onClick={() => setIsAddDialogOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Task
                </Button>
            </PageHeader>
            <div className="flex-1 overflow-x-auto">
                <div className="inline-grid grid-cols-5 gap-6 min-w-max pb-4">
                    {columns.map(column => (
                        <div key={column.status} className="w-80">
                            <h2 className="text-lg font-semibold mb-4 px-1 flex justify-between items-center">
                                {column.status}
                                <span className="text-sm font-normal bg-muted text-muted-foreground rounded-full h-6 w-6 flex items-center justify-center">{column.tasks.length}</span>
                            </h2>
                            <div className="space-y-4">
                                {column.tasks.map(task => {
                                    const assignee = users.find(user => user.id === task.assigneeId);
                                    const project = projects.find(p => p.id === task.projectId);
                                    const taskTags = task.tags.map(tagId => tags.find(tag => tag.id === tagId)).filter(Boolean);

                                    return (
                                        <TaskCard 
                                            key={task.id} 
                                            task={task} 
                                            assignee={assignee} 
                                            project={project} 
                                            tags={taskTags as Tag[]}
                                            onDeleteTask={handleDeleteTask}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Add Task Dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add a new task</DialogTitle>
                        <DialogDescription>Fill in the details below to create a new task.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="title" className="text-right">Title</Label>
                            <Input 
                                id="title" 
                                value={newTask.title} 
                                onChange={(e) => setNewTask({...newTask, title: e.target.value})} 
                                className="col-span-3"
                                placeholder="e.g. Design the landing page" 
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="description" className="text-right">Description</Label>
                            <Textarea 
                                id="description" 
                                value={newTask.description}
                                onChange={(e) => setNewTask({...newTask, description: e.target.value})} 
                                className="col-span-3"
                                placeholder="Add more details about the task..."
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="project" className="text-right">Project</Label>
                             <Select 
                                value={newTask.projectId?.toString()}
                                onValueChange={(value) => setNewTask({...newTask, projectId: parseInt(value)})}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Select a project" />
                                </SelectTrigger>
                                <SelectContent>
                                    {projects.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="priority" className="text-right">Priority</Label>
                             <Select 
                                value={newTask.priority}
                                onValueChange={(value: Task['priority']) => setNewTask({...newTask, priority: value})}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Low">Low</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddTask} disabled={isPending}>
                            {isPending ? 'Adding...' : 'Add Task'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
