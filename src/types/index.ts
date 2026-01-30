export type ViewMode = "Day" | "Week" | "Month" | "Year";

export interface ProjectMeta {
    title: string;
    lastModified: number;
    version: string;
    author?: string;
}

export interface ProjectSettings {
    viewMode: ViewMode;
    weekendHighlight: boolean;
    startDayOfWeek: 0 | 1; // 0 (Sun) or 1 (Mon)
}

export interface Task {
    id: string;              // UUID (v4)
    name: string;
    start: string;           // ISO Date (YYYY-MM-DD)
    end: string;             // ISO Date (YYYY-MM-DD)
    duration: number;        // Calculated in days
    progress: number;        // 0 to 100
    dependencies: string[];  // Array of predecessor Task IDs
    parentId: string | null; // UUID of parent
    isExpanded: boolean;     // UI state
    color?: string;          // Hex code override
    notes?: string;
}

export interface Project {
    meta: ProjectMeta;
    settings: ProjectSettings;
    tasks: Task[];
}
