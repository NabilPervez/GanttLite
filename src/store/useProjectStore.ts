import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Project, Task, ViewMode } from '../types';
import { addDays, differenceInCalendarDays, parseISO, startOfWeek, endOfWeek } from 'date-fns';

interface ProjectState extends Project {
    setProject: (project: Project) => void;
    updateTask: (taskId: string, updates: Partial<Task>) => void;
    toggleTaskExpansion: (taskId: string) => void;
    setViewMode: (mode: ViewMode) => void;
    addTask: (task: Task) => void;
    deleteTask: (taskId: string) => void;
    indentTask: (taskId: string) => void;
    outdentTask: (taskId: string) => void;

    selectedTaskId: string | null;
    selectTask: (taskId: string | null) => void;

    // Computed helpers
    getProjectRange: () => { startDate: Date; endDate: Date; totalDays: number };
    getColumnWidth: () => number;
}

const mockTasks: Task[] = [
    {
        id: 't-1',
        name: 'Planning Phase',
        start: '2023-10-01',
        end: '2023-10-14',
        duration: 14,
        progress: 0,
        dependencies: [],
        parentId: null,
        isExpanded: true,
    },
    {
        id: 't-1-1',
        name: 'Define Requirements',
        start: '2023-10-01',
        end: '2023-10-05',
        duration: 5,
        progress: 20,
        dependencies: [],
        parentId: 't-1',
        isExpanded: true,
        color: '#22c55e', // green-500
    },
    {
        id: 't-1-2',
        name: 'Wireframing',
        start: '2023-10-06',
        end: '2023-10-10',
        duration: 5,
        progress: 0,
        dependencies: ['t-1-1'],
        parentId: 't-1',
        isExpanded: true,
        color: '#fb923c', // orange-400
    },
    {
        id: 't-2',
        name: 'Development Phase',
        start: '2023-10-15',
        end: '2023-11-30',
        duration: 45,
        progress: 0,
        dependencies: [],
        parentId: null,
        isExpanded: true,
    },
    {
        id: 't-2-1',
        name: 'Setup Environment',
        start: '2023-10-15',
        end: '2023-10-16',
        duration: 2,
        progress: 0,
        dependencies: [],
        parentId: 't-2',
        isExpanded: true,
        color: '#9ca3af', // gray-400
    },
    {
        id: 't-2-2',
        name: 'Frontend Implementation',
        start: '2023-10-17',
        end: '2023-11-10',
        duration: 25,
        progress: 0,
        dependencies: ['t-2-1'],
        parentId: 't-2',
        isExpanded: true,
        color: '#9ca3af', // gray-400
    },
];

export const useProjectStore = create<ProjectState>()(
    persist(
        (set, get) => ({
            meta: {
                title: 'Website Redesign',
                lastModified: Date.now(),
                version: '1.0',
                author: 'Demo User',
            },
            settings: {
                viewMode: 'Week',
                weekendHighlight: true,
                startDayOfWeek: 1,
            },
            tasks: mockTasks,
            selectedTaskId: null,

            setProject: (project: Project) => set(project),

            selectTask: (taskId: string | null) => set({ selectedTaskId: taskId }),

            updateTask: (taskId: string, updates: Partial<Task>) =>
                set((state: ProjectState) => ({
                    tasks: state.tasks.map((t: Task) => (t.id === taskId ? { ...t, ...updates } : t)),
                    meta: { ...state.meta, lastModified: Date.now() },
                })),

            toggleTaskExpansion: (taskId: string) =>
                set((state: ProjectState) => ({
                    tasks: state.tasks.map((t: Task) =>
                        t.id === taskId ? { ...t, isExpanded: !t.isExpanded } : t
                    ),
                })),

            setViewMode: (mode: ViewMode) =>
                set((state: ProjectState) => ({
                    settings: { ...state.settings, viewMode: mode },
                })),

            addTask: (task: Task) =>
                set((state: ProjectState) => ({
                    tasks: [...state.tasks, task],
                    meta: { ...state.meta, lastModified: Date.now() },
                })),

            deleteTask: (taskId: string) =>
                set((state: ProjectState) => ({
                    tasks: state.tasks.filter((t: Task) => t.id !== taskId && t.parentId !== taskId),
                    meta: { ...state.meta, lastModified: Date.now() },
                })),

            indentTask: (taskId: string) =>
                set((state: ProjectState) => {
                    const taskIndex = state.tasks.findIndex(t => t.id === taskId);
                    if (taskIndex <= 0) return {};

                    const task = state.tasks[taskIndex];
                    const prevTask = state.tasks[taskIndex - 1];

                    const newParentId = prevTask.id;

                    const newTasks = [...state.tasks];
                    newTasks[taskIndex] = { ...task, parentId: newParentId };

                    return { tasks: newTasks, meta: { ...state.meta, lastModified: Date.now() } };
                }),

            outdentTask: (taskId: string) =>
                set((state: ProjectState) => {
                    const taskIndex = state.tasks.findIndex(t => t.id === taskId);
                    const task = state.tasks[taskIndex];

                    if (!task.parentId) return {}; // Already root

                    const currentParent = state.tasks.find(t => t.id === task.parentId);
                    const newParentId = currentParent?.parentId || null;

                    const newTasks = [...state.tasks];
                    newTasks[taskIndex] = { ...task, parentId: newParentId };

                    return { tasks: newTasks, meta: { ...state.meta, lastModified: Date.now() } };
                }),

            getProjectRange: () => {
                const { tasks } = get();
                if (tasks.length === 0) {
                    const now = new Date();
                    return { startDate: startOfWeek(now), endDate: endOfWeek(now), totalDays: 7 };
                }
                const timestamps = tasks.flatMap(t => [parseISO(t.start).getTime(), parseISO(t.end).getTime()]);
                const minTime = Math.min(...timestamps);
                const maxTime = Math.max(...timestamps);

                // Add buffer
                const startDate = addDays(new Date(minTime), -7);
                const endDate = addDays(new Date(maxTime), 14);
                const totalDays = differenceInCalendarDays(endDate, startDate);

                return { startDate, endDate, totalDays };
            },

            getColumnWidth: () => {
                const { settings } = get();
                switch (settings.viewMode) {
                    case 'Day': return 50;
                    case 'Week': return 30;
                    case 'Month': return 10;
                    default: return 30;
                }
            }
        }),
        {
            name: 'gantt_project_cache',
            partialize: (state) => ({
                meta: state.meta,
                settings: state.settings,
                tasks: state.tasks
            }),
        }
    )
);
