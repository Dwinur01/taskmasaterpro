'use client';

import React, { useState } from 'react';
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import TaskCard from "@/components/task-card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

import initialTasksData from "@/data/tasks.json";
import usersData from "@/data/users.json";
import tagsData from "@/data/tags.json";
import projectsData from "@/data/projects.json";

import { Task, User, Tag, Project } from "@/lib/types";

const KANBAN_COLUMNS: Task['status'][] = ['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'];

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>(initialTasksData as Task[]);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newTask, setNewTask] = useState<Partial<Task>>({
        title: '',
        description: '',
        projectId: projectsData[0].id,
        priority: 'Medium',
        status: 'To Do',
        tags: []
    });

    const handleAddTask = () => {
        if (!newTask.title) return; // Basic validation
        const finalTask: Task = {
            id: tasks.length + 1,
            title: newTask.title || 'Untitled Task',
            description: newTask.description || '',
            projectId: newTask.projectId || projectsData[0].id,
            assigneeId: 1, // Mock current user
            dueDate: new Date().toISOString(),
            priority: newTask.priority || 'Medium',
            status: newTask.status || 'To Do',
            tags: newTask.tags || [],
        };
        setTasks(prevTasks => [...prevTasks, finalTask]);
        setIsAddDialogOpen(false);
        setNewTask({ title: '', description: '', projectId: projectsData[0].id, priority: 'Medium', status: 'To Do', tags: [] });
    };

    const handleDeleteTask = (taskId: number) => {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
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
                                    const assignee = usersData.find(user => user.id === task.assigneeId);
                                    const project = projectsData.find(p => p.id === task.projectId);
                                    const taskTags = task.tags.map(tagId => tagsData.find(tag => tag.id === tagId)).filter(Boolean);

                                    return (
                                        <TaskCard 
                                            key={task.id} 
                                            task={task} 
                                            assignee={assignee} 
                                            project={project} 
                                            tags={taskTags}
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
                                    {projectsData.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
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
                        <Button onClick={handleAddTask}>Add Task</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
