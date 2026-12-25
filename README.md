# Task & Notes – React Minor Project 04

A simple and responsive web application built using React.js and Vite as part of the UNLOX Web Development Week 04 Minor Project.

The project combines two useful applications, a **To-Do App** and a **Notes App**, into one interface with simple navigation. Users can manage daily tasks and create personal notes. Both applications use browser Local Storage to save data, so information remains available even after refreshing the page.

## Features

### 1. To-Do App

- Add new tasks with an optional due date.
- Mark tasks as Completed or Pending.
- Edit existing tasks and their due dates.
- Delete tasks.
- Filter tasks by All, Completed, and Pending.
- Display total, completed, and pending task counts.
- Save tasks automatically using Local Storage.

### 2. Notes App

- Create notes with a title and content.
- Edit existing notes.
- Delete notes.
- View all notes in an organized card layout.
- Search notes by title or content.
- Organize notes using categories.
- Display note creation and last-updated timestamps.
- Save notes automatically using Local Storage.

### 3. General Features

- Simple navigation between To-Do and Notes.
- Responsive design for desktop, tablet, and mobile.
- Separate Local Storage data for both applications.
- Clean and easy-to-use interface.

## Technologies Used

- **React.js** – Building the user interface.
- **JavaScript (ES6+)** – Application logic and functionality.
- **JSX** – Writing React components.
- **Vite** – Development server and build tool.
- **CSS** – Styling and responsive layouts.
- **React Hooks** – State and side-effect management using `useState`, `useEffect`, and `useMemo`.
- **Local Storage** – Saving tasks and notes in the browser.

## Project Structure

```text
Task & Notes/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TodoApp.jsx
│   │   ├── TodoForm.jsx
│   │   ├── TodoList.jsx
│   │   ├── TodoItem.jsx
│   │   ├── TodoFilter.jsx
│   │   ├── NotesApp.jsx
│   │   ├── NoteForm.jsx
│   │   └── NoteCard.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js installed on your system.
- npm (included with Node.js).
- Git (for GitHub upload).

### 1. Clone the Repository

```bash
git clone https://github.com/arpbuilds/minor-project-3.git
```

### 2. Open the Project Folder

```bash
cd minor-project-3
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## GitHub Repository

The source code for this project is available on GitHub:

[Task & Notes – GitHub Repository](https://github.com/arpbuilds/minor-project-3)

## Deployment

This project can be deployed using Vercel.

1. Sign in to [Vercel](https://vercel.com/).
2. Import the GitHub repository.
3. Select Vite as the framework preset.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Click Deploy.

Vercel will generate a public URL after successful deployment.

## Note

Tasks and notes are stored in the browser's Local Storage. They are saved locally in the browser and are not synchronized between different devices or browsers.

---

**Project:** UNLOX Web Development – Week 04 Minor Project

**Topic:** To-Do App + Notes App using React.js

**Developed as a student learning project.**
