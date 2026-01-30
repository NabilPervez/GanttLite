import { useState, useCallback } from 'react';
import { Header } from './components/Layout/Header';
import { SplitPane } from './components/Layout/SplitPane';
import { TaskGrid } from './components/Gantt/TaskGrid';
import { Timeline } from './components/Gantt/Timeline';
import './App.css';

function App() {
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = useCallback((offset: number) => {
    setScrollTop(offset);
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark text-[#111418] dark:text-gray-100 font-display">
      <Header />
      <main className="flex-1 flex overflow-hidden relative">
        <SplitPane
          left={<TaskGrid scrollTop={scrollTop} onScrollAction={handleScroll} />}
          right={<Timeline scrollTop={scrollTop} onScrollAction={handleScroll} />}
        />
      </main>
    </div>
  );
}

export default App;
