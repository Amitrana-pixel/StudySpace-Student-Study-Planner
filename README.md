# StudySpace – Student Study Planner

StudySpace is a simple and responsive web-based study planner designed to help students organize their academic tasks, manage study time, track progress, and maintain quick notes in one place.

The application provides an easy-to-use dashboard with task management, a Pomodoro focus timer, and a quick notes section to support better study planning and productivity.

## Features

### 1. Dashboard
- Displays a personalized welcome message.
- Shows the current date.
- Displays completed tasks, pending tasks, and overall progress.
- Provides a quick overview of study activities.

### 2. Task Management
- Add tasks with a title, subject, and due date.
- Mark tasks as completed or pending.
- Delete individual tasks.
- Filter tasks by All, Pending, and Completed.
- Clear all completed tasks.
- Identify overdue tasks.

### 3. Focus Timer
- 25-minute focus session.
- 5-minute break session.
- Start, pause, and reset timer controls.
- Automatically switches between focus and break sessions when the timer finishes.

### 4. Quick Notes
- Write and save short study notes.
- Automatically saves notes in the browser.
- Keeps notes available when the application is reopened in the same browser.

### 5. Responsive Design
- Clean and user-friendly interface.
- Responsive layout for desktop, tablet, and mobile devices.
- Simple navigation between application sections.

### 6. Data Storage
- Uses browser LocalStorage to save tasks and notes.
- Data remains available in the same browser unless its site data is cleared.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling and responsive layout |
| JavaScript | Application functionality and interactivity |
| LocalStorage | Saving tasks and notes in the browser |
| Google Fonts | Typography |

## Project Structure

```text
Student_Study_Planner_Project/
│
├── .vscode/
│   └── launch.json
│
└── student_study_planner/
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md
```

## Installation and Setup

Follow these steps to run StudySpace on your computer.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Amitrana-pixel/StudySpace-Student-Study-Planner.git
```

### Step 2: Open the Project Folder

```bash
cd StudySpace-Student-Study-Planner/student_study_planner
```

### Step 3: Run the Application

Open the `index.html` file in your preferred web browser.

You can also open the project folder in Visual Studio Code and use the Live Server extension to run the application.

No backend server or database installation is required.

## How to Use

1. Open StudySpace in your web browser.
2. View your study overview on the dashboard.
3. Add a new task by entering its title, subject, and due date.
4. Manage tasks by marking them complete, deleting them, or applying filters.
5. Use the Focus Timer to organize study sessions and breaks.
6. Write important information in the Quick Notes section.
7. Track your study progress through the dashboard statistics.

## Data Storage

StudySpace uses the browser's LocalStorage feature to store application data.

The application uses the following storage keys:

| Storage Key | Description |
|---|---|
| `studyspace_tasks_v1` | Stores student tasks |
| `studyspace_notes_v1` | Stores quick notes |

All data is stored locally in the user's browser. The application does not use a cloud database or user authentication.

## Project Limitations

- Data is stored only in the local browser.
- Tasks and notes are not synchronized across devices.
- There is no user login or registration system.
- There are no audio alarms or automatic reminder notifications.
- Clearing browser site data may remove saved information.

## Future Enhancements

- User registration and login system.
- Cloud-based data storage and synchronization.
- Study reminders and notifications.
- Calendar integration.
- Study analytics and additional productivity features.

## Project Information

**Project Name:** StudySpace – Student Study Planner

**Project Type:** Web-Based Application

**Project Domain:** Web Development

**Developed By:** Amit Kumar

**Technologies:** HTML, CSS, JavaScript and LocalStorage

## Author

**Amit Kumar**

GitHub: [@Amitrana-pixel](https://github.com/Amitrana-pixel)

## Repository

[StudySpace – Student Study Planner](https://github.com/Amitrana-pixel/StudySpace-Student-Study-Planner)

---

*StudySpace – Plan Better. Focus Better. Achieve More.*
