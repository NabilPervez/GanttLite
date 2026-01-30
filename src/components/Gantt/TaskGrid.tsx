import { FixedSizeList as List } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { useProjectStore } from '../../store/useProjectStore';
import type { Task } from '../../types';
import { type CSSProperties, useRef, useEffect } from 'react';
import clsx from 'clsx';

interface RowData {
    tasks: Task[];
    selectedTaskId: string | null;
    selectTask: (id: string | null) => void;
}

interface RowProps {
    index: number;
    style: CSSProperties;
    data: RowData;
}

const Row = ({ index, style, data }: RowProps) => {
    const { tasks, selectedTaskId, selectTask } = data;
    const task = tasks[index];
    const isParent = task.duration > 5;
    const isSelected = selectedTaskId === task.id;

    return (
        <div style={style}
            onClick={() => selectTask(task.id)}
            className={clsx(
                "flex items-center text-sm border-b border-border-light dark:border-gray-800 transition-colors cursor-pointer",
                isSelected
                    ? "bg-blue-50/80 dark:bg-blue-900/40 border-l-4 border-l-primary"
                    : "hover:bg-blue-50/50 dark:hover:bg-blue-900/10 border-l-4 border-l-transparent",
                task.parentId && !isSelected ? "bg-gray-50/30 dark:bg-gray-800/20" : ""
            )}>
            <div className="w-12 text-center text-gray-400 font-mono text-xs border-r border-border-light/50 dark:border-gray-800 h-full flex items-center justify-center">
                {task.id.replace('t-', '')}
            </div>
            <div className={clsx("flex-1 px-3 flex items-center gap-2 h-full border-r border-border-light/50 dark:border-gray-800", isParent ? "font-bold text-gray-800 dark:text-white" : "text-gray-700 dark:text-gray-300")}>
                <div style={{ paddingLeft: task.parentId ? 20 : 0 }} className="flex items-center gap-2 w-full">
                    {task.parentId && <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>}
                    {!task.parentId && (
                        <button className="hover:bg-gray-200 dark:hover:bg-gray-700 rounded p-0.5 text-gray-500">
                            <span className="material-symbols-outlined text-base">expand_more</span>
                        </button>
                    )}
                    <span className="truncate">{task.name}</span>
                </div>
            </div>
            <div className="w-24 px-3 text-gray-600 dark:text-gray-400 text-xs border-r border-border-light/50 dark:border-gray-800 h-full flex items-center">{task.start}</div>
            <div className="w-24 px-3 text-gray-600 dark:text-gray-400 text-xs border-r border-border-light/50 dark:border-gray-800 h-full flex items-center">{task.end}</div>
            <div className="w-20 px-3 text-center text-gray-600 dark:text-gray-400 border-r border-border-light/50 dark:border-gray-800 h-full flex items-center justify-center">{task.duration}d</div>
            <div className="w-16 px-2 text-center text-gray-400 h-full flex items-center justify-center">
                {task.dependencies.length > 0 ? (
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-sm px-1 py-0.5 text-xs text-gray-500">
                        {task.dependencies[0].replace('t-', '')}
                    </div>
                ) : '-'}
            </div>
        </div>
    );
};

interface TaskGridProps {
    scrollTop?: number;
    onScrollAction?: (offset: number) => void;
}

export const TaskGrid = ({ scrollTop, onScrollAction }: TaskGridProps) => {
    const { tasks, selectedTaskId, selectTask } = useProjectStore();
    const listRef = useRef<any>(null);

    useEffect(() => {
        if (typeof scrollTop === 'number' && listRef.current) {
            listRef.current.scrollTo(scrollTop);
        }
    }, [scrollTop]);

    // @ts-expect-error ListOnScrollProps types
    const handleScroll = ({ scrollOffset, scrollUpdateWasRequested }) => {
        if (!scrollUpdateWasRequested && onScrollAction) {
            onScrollAction(scrollOffset);
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Table Header */}
            <div className="flex items-center h-12 border-b border-border-light dark:border-border-dark bg-gray-50 dark:bg-[#1a202c] text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex-none">
                <div className="w-12 px-2 text-center border-r border-border-light/50 dark:border-gray-800">ID</div>
                <div className="flex-1 px-3 border-r border-border-light/50 dark:border-gray-800">Task Name</div>
                <div className="w-24 px-3 border-r border-border-light/50 dark:border-gray-800">Start</div>
                <div className="w-24 px-3 border-r border-border-light/50 dark:border-gray-800">End</div>
                <div className="w-20 px-3 border-r border-border-light/50 dark:border-gray-800 text-center">Dur.</div>
                <div className="w-16 px-2 text-center">Pred.</div>
            </div>

            {/* Virtualized List */}
            <div className="flex-1">
                {/* @ts-expect-error Typescript struggles with AutoSizer children prop types in this strict mode */}
                <AutoSizer>
                    {({ height, width }: { height: number; width: number }) => (
                        <List
                            ref={listRef}
                            height={height}
                            itemCount={tasks.length}
                            itemSize={40}
                            width={width}
                            itemData={{ tasks, selectedTaskId, selectTask }}
                            onScroll={handleScroll}
                        >
                            {Row}
                        </List>
                    )}
                </AutoSizer>
            </div>

            {/* Footer */}
            <div className="h-10 border-t border-border-light dark:border-border-dark flex items-center justify-between px-4 bg-gray-50 dark:bg-[#1a202c] text-xs text-gray-500 flex-none">
                <span>Showing {tasks.length} tasks</span>
                <div className="flex gap-2">
                    <button className="hover:text-primary disabled:opacity-50" disabled><span className="material-symbols-outlined text-base">chevron_left</span></button>
                    <button className="hover:text-primary"><span className="material-symbols-outlined text-base">chevron_right</span></button>
                </div>
            </div>
        </div>
    );
};
