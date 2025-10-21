'use client';

import PageHeader from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bar, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { useEffect, useState } from "react";
import { getTasks, getProjects } from "@/lib/data";
import { Task, Project } from "@/lib/types";


export default function ReportsPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);

     useEffect(() => {
        async function fetchData() {
            const tasksData = await getTasks();
            const projectsData = await getProjects();
            setTasks(tasksData);
            setProjects(projectsData);
        }
        fetchData();
    }, []);

    const taskCompletionData = [
        { month: "May", completed: 12 },
        { month: "Jun", completed: 19 },
        { month: "Jul", completed: 25 },
        { month: "Aug", completed: tasks.filter(t => t.status === 'Done').length },
    ];

    const projectStatusData = [
        { name: 'Active', value: projects.filter(p => p.status === 'Active').length, fill: 'hsl(var(--primary))' },
        { name: 'On Hold', value: projects.filter(p => p.status === 'On Hold').length, fill: 'hsl(var(--muted-foreground))' },
        { name: 'Completed', value: projects.filter(p => p.status === 'Completed').length, fill: 'hsl(var(--accent))' },
    ];


    const chartConfig = {
        completed: {
          label: "Completed",
          color: "hsl(var(--primary))",
        },
    }

    return (
        <div>
            <PageHeader title="Reports" description="Analytics and insights into your team's productivity." />
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Task Completion Trends</CardTitle>
                        <CardDescription>Number of tasks completed per month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfig} className="h-[300px] w-full">
                            <BarChart data={taskCompletionData} accessibilityLayer>
                                <XAxis
                                    dataKey="month"
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={8}
                                    fontSize={12}
                                />
                                <YAxis 
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={8}
                                    fontSize={12}
                                />
                                <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                <Bar dataKey="completed" fill="var(--color-completed)" radius={4} />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Project Performance</CardTitle>
                        <CardDescription>Current status of all projects.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <ChartContainer config={{}} className="h-[300px] w-full">
                            <PieChart>
                                <Tooltip content={<ChartTooltipContent hideLabel />} />
                                <Pie 
                                    data={projectStatusData} 
                                    dataKey="value" 
                                    nameKey="name" 
                                    cx="50%" 
                                    cy="50%" 
                                    outerRadius={100} 
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                     {projectStatusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
