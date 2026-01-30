import { useProjectStore } from '../../store/useProjectStore';

export const Header = () => {
    const { meta, settings, setViewMode, selectedTaskId, indentTask, outdentTask } = useProjectStore();

    return (
        <header className="bg-white dark:bg-[#1a202c] border-b border-border-light dark:border-border-dark flex-none z-20 shadow-sm">
            {/* Row 1: Branding & User Profile */}
            <div className="flex items-center justify-between px-6 py-2 border-b border-border-light/50 dark:border-border-dark/50">
                <div className="flex items-center gap-3">
                    <div className="size-6 text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-2xl">bar_chart_4_bars</span>
                    </div>
                    <h1 className="text-lg font-bold tracking-tight text-[#111418] dark:text-white">GanttLite</h1>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2 text-gray-500 hover:text-primary transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                        <span className="material-symbols-outlined text-xl">help</span>
                    </button>
                    <div className="h-8 w-[1px] bg-gray-200 dark:bg-gray-700 mx-1"></div>
                    <button className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs border border-primary/20">
                            U
                        </div>
                        <span className="text-sm font-medium hidden sm:block">User</span>
                    </button>
                </div>
            </div>

            {/* Row 2: Project Controls & Actions */}
            <div className="flex flex-wrap items-center justify-between px-6 py-3 gap-4">
                {/* Left: Title & History */}
                <div className="flex flex-col min-w-[200px]">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <h2 className="text-xl font-bold leading-tight text-gray-900 dark:text-white">{meta.title}</h2>
                        <span className="material-symbols-outlined text-gray-400 opacity-0 group-hover:opacity-100 text-lg">edit</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
                        Last saved locally at {new Date(meta.lastModified).toLocaleTimeString()}
                    </p>
                </div>

                {/* Center: Tools & View Toggles */}
                <div className="flex items-center gap-4 flex-1 justify-center">
                    <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                        <button className="p-1.5 hover:bg-white dark:hover:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300 transition-shadow shadow-sm hover:shadow">
                            <span className="material-symbols-outlined text-xl">undo</span>
                        </button>
                        <button className="p-1.5 hover:bg-white dark:hover:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300 transition-shadow hover:shadow">
                            <span className="material-symbols-outlined text-xl">redo</span>
                        </button>
                    </div>

                    {/* Indent/Outdent */}
                    <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1 hidden md:flex">
                        <button
                            onClick={() => selectedTaskId && outdentTask(selectedTaskId)}
                            disabled={!selectedTaskId}
                            className="p-1.5 hover:bg-white dark:hover:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300 transition-shadow hover:shadow disabled:opacity-50"
                            title="Outdent"
                        >
                            <span className="material-symbols-outlined text-xl">format_indent_decrease</span>
                        </button>
                        <button
                            onClick={() => selectedTaskId && indentTask(selectedTaskId)}
                            disabled={!selectedTaskId}
                            className="p-1.5 hover:bg-white dark:hover:bg-gray-700 rounded-md text-gray-600 dark:text-gray-300 transition-shadow hover:shadow disabled:opacity-50"
                            title="Indent"
                        >
                            <span className="material-symbols-outlined text-xl">format_indent_increase</span>
                        </button>
                    </div>

                    <div className="w-[1px] h-8 bg-gray-200 dark:bg-gray-700 hidden md:block"></div>

                    <div className="flex h-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
                        {(['Day', 'Week', 'Month'] as const).map((mode) => (
                            <button
                                key={mode}
                                onClick={() => setViewMode(mode)}
                                className={`cursor-pointer h-full px-3 flex items-center justify-center rounded-md text-sm font-medium transition-all ${settings.viewMode === mode
                                        ? 'bg-white dark:bg-gray-600 shadow-sm text-primary dark:text-white'
                                        : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                                    }`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Primary Actions */}
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 h-9 px-3 rounded-lg border border-border-light dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors">
                        <span className="material-symbols-outlined text-lg">upload</span>
                        <span className="hidden lg:inline">Import</span>
                    </button>
                    <button className="flex items-center gap-2 h-9 px-3 rounded-lg border border-border-light dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors">
                        <span className="material-symbols-outlined text-lg">download</span>
                        <span className="hidden lg:inline">Export</span>
                    </button>
                    <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-primary hover:bg-blue-600 text-white shadow-sm text-sm font-bold tracking-wide transition-colors">
                        <span className="material-symbols-outlined text-lg">add</span>
                        <span>New Task</span>
                    </button>
                </div>
            </div>
        </header>
    );
};
