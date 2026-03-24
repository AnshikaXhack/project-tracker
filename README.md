# Project Tracker

## Setup Instructions

```bash
npm install
npm run dev
```

## State Management (Why Zustand?)

I used Zustand for global state management because it is lightweight, simple, and avoids boilerplate compared to Redux. It allows direct state updates and works well for managing tasks, filters, and UI state across multiple views.

## Virtual Scrolling

Virtual scrolling is implemented manually by rendering only visible rows based on scroll position. This ensures performance even with 500+ tasks by avoiding unnecessary DOM nodes and reducing re-renders.

## Drag and Drop Approach

I implemented custom drag-and-drop using pointer events instead of any external libraries. The dragged element follows the cursor, and on drop, the task status updates based on the target column. This ensures full control and meets assignment constraints.

## Lighthouse Score

## 🚀 Lighthouse Score

![Lighthouse](./public/lighthouse.png)