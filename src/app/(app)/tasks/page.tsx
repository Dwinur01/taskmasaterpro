import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import TaskCard from "@/components/task-card";

import tasksData from "@/data/tasks.json";
import usersData from "@/data/users.json";
import tagsData from "@/data/tags.json";
import projectsData from "@/data/projects.json";

import { Task } from "@/lib/types";

const KANBAN_COLUMNS: Task['status'][] = ['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'];

export default function TasksPage() {
    const columns = KANBAN_COLUMNS.map(status => ({
        status,
        tasks: tasksData.filter(task => task.status === status)
    }));

    return (
        <div className="flex flex-col h-full">
            <PageHeader title="My Tasks" description="Drag and drop tasks to change their status.">
                <Button>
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
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
