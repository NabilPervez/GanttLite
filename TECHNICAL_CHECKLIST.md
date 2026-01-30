# GanttLite Technical Checklist & Implementation Plan

Based on Master Product Requirements Document (PRD) Version 2.1.

## Phase 1: Foundation & Data Structure (The Backbone)
- [x] **Project Setup**
    - [x] Initialize Vite + React + TypeScript
    - [x] Install dependencies (`tailwindcss`, `zustand`, `date-fns`, `react-window`, `clsx`, `tailwind-merge`)
    - [x] Configure Tailwind CSS (Colors, Fonts)
- [x] **State Management & Schema**
    - [x] Define TypeScript Interfaces (`Project`, `Task`, `Settings`)
    - [x] Set up Zustand Store (`useProjectStore`)
    - [ ] Implement `updateTask` with full partial updates (Partially done)
    - [ ] Implement `addTask` (basic) (Partially done)
    - [ ] Implement `deleteTask` (recursive children deletion)
- [ ] **Data Logic**
    - [x] Implement `indentTask` (Hierarchy logic)
    - [x] Implement `outdentTask` (Hierarchy logic)
    - [ ] Implement Parent Roll-up Logic (Start, End, Duration calculation from children)

## Phase 2: Interface & Grid (The Left Pane)
- [x] **Layout**
    - [x] Create Main Layout Shell (Header, Main Content)
    - [x] Implement Resizable Split Pane (Grid vs Chart)
- [x] **Grid Implementation**
    - [x] Create `TaskGrid` component
    - [x] Implement Virtualization (`react-window` FixedSizeList)
    - [x] Render Columns: ID, Name, Start, End, Duration, Predecessors
    - [ ] Implement Inline Editing (Click to edit, Blur to save)
    - [ ] Visual Hierarchy (Indentation for children, Bold for parents)

## Phase 3: The Gantt Chart (The Right Pane)
- [ ] **Timeline Visuals**
    - [ ] Implement `TimelineHeader` (Dates/Months) tied to scroll
    - [ ] Create Coordinate System (Time-to-Pixel converter)
    - [ ] Implement `TaskBar` rendering (SVG/Divs)
    - [ ] Visualize Parent vs Child bars
    - [ ] Implement Zoom Levels (Day, Week, Month)
- [x] **Synchronization**
    - [x] Sync Vertical Scroll between Grid and Chart

## Phase 4: Interactivity & Advanced Logic (The Engine)
- [ ] **Drag & Drop**
    - [ ] Implement Task Bar Dragging (Move X-axis)
    - [ ] Implement Task Resizing (Drag right edge)
    - [ ] Update Dates on Drop/Resize End
- [ ] **Dependency Engine**
    - [ ] Render Dependency Lines (SVG Bezier curves)
    - [ ] Implement Auto-Scheduling (Propagate changes from predecessor to successor)
    - [ ] Implement Circular Dependency Detection
- [ ] **Undo/Redo**
    - [ ] Implement History Stack (Past/Future)
    - [ ] Connect actions to History (Snapshotting)

## Phase 5: Persistence & Polish (Final Touches)
- [x] **Data Persistence**
    - [x] Implement Auto-save to `localStorage` (Debounced)
    - [ ] Implement File Export (JSON Download)
    - [ ] Implement File Import (JSON Parsing & Validation)
- [ ] **PWA & Offline**
    - [ ] Configure `vite-plugin-pwa` (if needed) or manual Service Worker
    - [ ] Verify Offline capabilities
- [ ] **Final Testing**
    - [ ] Performance test with 500 tasks
    - [ ] Edge cases (Zero duration, weekends, loops)

## Phase 6: Deployment & Handover
- [ ] **Git Setup**
    - [ ] Initialize Git Repo
    - [ ] Commit Initial Code
    - [ ] Add Remote & Push
