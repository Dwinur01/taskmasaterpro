'use client';

import PageHeader from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { useState, useEffect } from "react";
import { isSameDay, format } from 'date-fns';
import { Badge } from "@/components/ui/badge";
import { Task } from "@/lib/types";
import { getTasks } from "@/lib/data";


export default function CalendarPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        async function fetchTasks() {
            const tasksData = await getTasks();
            setTasks(tasksData);
        }
        fetchTasks();
    }, []);


    const tasksOnSelectedDate = date 
        ? tasks.filter(task => isSameDay(new Date(task.dueDate), date))
        : [];

    const taskDates = tasks.map(task => new Date(task.dueDate));

    const getPriorityBadgeVariant = (priority: string) => {
        switch (priority) {
            case 'High': return 'destructive';
            case 'Medium': return 'secondary';
            case 'Low': return 'outline';
            default: return 'default';
        }
    };

    return (
        <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                 <PageHeader title="Calendar" description="View your tasks by due date." />
                 <Card>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="p-0"
                        classNames={{
                            months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                            month: "space-y-4 w-full",
                            table: "w-full border-collapse space-y-1",
                            head_row: "flex justify-around",
                            head_cell: "text-muted-foreground rounded-md w-full justify-center font-normal text-[0.8rem]",
                            row: "flex w-full mt-2 justify-around",
                            cell: "h-full w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                            day: "h-16 w-full p-1 font-normal aria-selected:opacity-100 flex items-start justify-center",
                            day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                        }}
                        modifiers={{
                            hasTask: taskDates,
                        }}
                        modifiersClassNames={{
                            hasTask: "relative",
                        }}
                        components={{
                            DayContent: ({ date, ...props }) => {
                                const hasTask = taskDates.some(taskDate => isSameDay(date, taskDate));
                                return (
                                    <div {...props}>
                                        {props.children}
                                        {hasTask && <span className="absolute bottom-2 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-primary"></span>}
                                    </div>
                                );
                            },
                        }}
                    />
                 </Card>
            </div>
            <div>
                <div className="sticky top-20">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tasks for {date ? format(date, 'MMMM d, yyyy') : 'selected date'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {tasksOnSelectedDate.length > 0 ? (
                                <ul className="space-y-3">
                                    {tasksOnSelectedDate.map(task => (
                                        <li key={task.id} className="p-3 rounded-lg bg-muted">
                                            <div className="flex justify-between items-start">
                                                <p className="font-medium">{task.title}</p>
                                                <Badge variant={getPriorityBadgeVariant(task.priority)}>{task.priority}</Badge>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-muted-foreground">No tasks due on this date.</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
