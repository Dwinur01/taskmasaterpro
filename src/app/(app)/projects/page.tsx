import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle, List, LayoutGrid } from "lucide-react";
import ProjectCard from "@/components/project-card";

import projectsData from "@/data/projects.json";
import tasksData from "@/data/tasks.json";
import usersData from "@/data/users.json";

export default function ProjectsPage() {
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
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Project
                </Button>
            </PageHeader>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projectsData.map(project => {
                    const projectTasks = tasksData.filter(task => task.projectId === project.id);
                    const completedTasksCount = projectTasks.filter(task => task.status === 'Done').length;
                    const members = project.members.map(memberId => 
                        usersData.find(user => user.id === memberId)
                    ).filter(Boolean); // filter out undefined if user not found

                    return (
                        <ProjectCard 
                            key={project.id}
                            project={project}
                            taskCount={projectTasks.length}
                            completedTaskCount={completedTasksCount}
                            members={members}
                        />
                    );
                })}
            </div>
        </div>
    );
}
