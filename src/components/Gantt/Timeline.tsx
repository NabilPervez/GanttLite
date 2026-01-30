import { FixedSizeList as List } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { useProjectStore } from '../../store/useProjectStore';
import type { Task } from '../../types';
import { parseISO, differenceInCalendarDays, format, addDays } from 'date-fns';
import { type CSSProperties, useRef, useEffect } from 'react';
import clsx from 'clsx';

interface TimelineRowProps {
    index: number;
    style: CSSProperties;
    data: { tasks: Task[], startDate: Date, columnWidth: number };
}

const TimelineRow = ({ index, style, data }: TimelineRowProps) => {
    const { tasks, startDate, columnWidth } = data;
    const task = tasks[index];

    // Safety check for invalid dates
    if (!task.start || !task.end) return null;

    const x = differenceInCalendarDays(parseISO(task.start), startDate) * columnWidth;
    const width = task.duration * columnWidth;

    return (
        <div style={style} className="relative border-b border-gray-100 dark:border-gray-800 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
            {/* Task Bar */}
            <div
                className={clsx(
                    "absolute h-5 rounded-md shadow-sm border top-2.5",
                    task.parentId ? "bg-gray-800 dark:bg-gray-400 opacity-80 h-4 top-3 rounded-sm" :
                        task.color ? "" : "bg-primary border-primary/20"
                )}
                style={{
                    left: x,
                    width: width,
                    backgroundColor: task.color,
                    // Parent styling
                    ...(task.parentId ? {
                        background: 'none',
                        backgroundColor: 'transparent',
                        border: 'none',
                        boxShadow: 'none'
                    } : {})
                }}
            >
                {task.parentId ? (
                    <>
                        {/* Bracket Style for Parent */}
                        <div className="absolute h-4 left-0 right-0 bg-gray-800 dark:bg-gray-400 opacity-80 rounded-sm"></div>
                        <div className="absolute h-3 w-3 border-l-2 border-b-2 border-gray-800 dark:border-gray-400 left-0 top-1"></div>
                        <div className="absolute h-3 w-3 border-r-2 border-b-2 border-gray-800 dark:border-gray-400 right-0 top-1"></div>
                    </>
                ) : (
                    <div className="h-full w-full relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"></div>
                    </div>
                )}
            </div>

            {/* Label for context (optional) */}
            {!task.parentId && (
                <div
                    className="absolute text-xs text-gray-500 truncate pl-2"
                    style={{ left: x + width, top: 12 }}
                >
                    {/* {task.name} */}
                </div>
            )}
        </div>
    );
};

interface TimelineProps {
    scrollTop?: number;
    onScrollAction?: (offset: number) => void;
}

export const Timeline = ({ scrollTop, onScrollAction }: TimelineProps) => {
    const { tasks, getProjectRange, getColumnWidth } = useProjectStore();
    const { startDate, totalDays } = getProjectRange();
    const columnWidth = getColumnWidth();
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

    // Generate header dates
    const days = Array.from({ length: totalDays }, (_, i) => addDays(startDate, i));

    return (
        <div className="flex-1 flex flex-col h-full bg-white dark:bg-[#1a202c]">
            {/* Timeline Header */}
            <div className="flex-none h-12 border-b border-border-light dark:border-border-dark bg-gray-50 dark:bg-[#1a202c] overflow-hidden relative">
                <div className="flex h-full overflow-x-auto hide-scrollbar" style={{ width: '100%' }}>
                    <div className="flex h-full relative" style={{ width: totalDays * columnWidth }}>
                        {days.map((day, i) => (
                            <div
                                key={i}
                                className="h-full border-r border-border-light/30 dark:border-gray-800 flex items-center justify-center text-[10px] text-gray-500"
                                style={{ width: columnWidth, minWidth: columnWidth }}
                            >
                                {format(day, 'dd')} <br /> {format(day, 'EEEEE')}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chart Body */}
            <div className="flex-1 overflow-auto relative">
                <div className="absolute inset-0 h-full pointer-events-none z-0 flex" style={{ width: totalDays * columnWidth }}>
                    {/* Grid Lines Background */}
                    {days.map((_, i) => (
                        <div
                            key={i}
                            className={clsx(
                                "h-full border-r border-border-light/30 dark:border-gray-800",
                                [0, 6].includes(addDays(startDate, i).getDay()) ? "bg-gray-50/50 dark:bg-gray-800/30" : "" // Weekend
                            )}
                            style={{ width: columnWidth, minWidth: columnWidth }}
                        ></div>
                    ))}
                </div>

                <div className="absolute inset-0 z-10 w-full h-full">
                    {/* @ts-expect-error AutoSizer children types */}
                    <AutoSizer>
                        {({ height }: { height: number; width: number }) => (
                            <List
                                ref={listRef}
                                height={height}
                                itemCount={tasks.length}
                                itemSize={40}
                                width={totalDays * columnWidth} // Width is full scrollable width
                                itemData={{ tasks, startDate, columnWidth }}
                                style={{ overflowX: 'hidden' }}
                                onScroll={handleScroll}
                            >
                                {TimelineRow}
                            </List>
                        )}
                    </AutoSizer>
                </div>
            </div>
        </div>
    );
};
