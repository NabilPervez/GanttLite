import { useState, useRef, useEffect, type ReactNode } from 'react';

interface SplitPaneProps {
    left: ReactNode;
    right: ReactNode;
    initialLeftWidth?: number;
    minLeftWidth?: number;
    maxLeftWidth?: number;
}

export const SplitPane = ({
    left,
    right,
    initialLeftWidth = 400,
    minLeftWidth = 300,
    maxLeftWidth = 800,
}: SplitPaneProps) => {
    const [leftWidth, setLeftWidth] = useState(initialLeftWidth);
    const isDragging = useRef(false);

    const handleMouseDown = (_e: React.MouseEvent) => {
        isDragging.current = true;
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;

            const newWidth = Math.min(Math.max(e.clientX, minLeftWidth), maxLeftWidth);
            setLeftWidth(newWidth);
        };

        const handleMouseUp = () => {
            if (isDragging.current) {
                isDragging.current = false;
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
            }
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [minLeftWidth, maxLeftWidth]);

    return (
        <div className="flex-1 flex overflow-hidden relative">
            <div
                style={{ width: leftWidth }}
                className="flex flex-col border-r border-border-light dark:border-border-dark bg-white dark:bg-[#1a202c] z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]"
            >
                {left}
            </div>

            {/* Resizer Handle */}
            <div
                className="w-1 cursor-col-resize hover:bg-primary absolute z-20 h-full opacity-0 hover:opacity-100 transition-opacity"
                style={{ left: leftWidth - 2 }} // Center the hit area
                onMouseDown={handleMouseDown}
            />

            <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-[#1a202c]">
                {right}
            </div>
        </div>
    );
};
