# StudySpace — Student Study Planner

**Subject:** Multimedia Systems (3IBCA504)  
**Project type:** Individual mini-project  
**Technologies:** HTML5, CSS3, JavaScript (Vanilla)

## 1. Project overview
StudySpace is a responsive, dark-themed student study planner. It helps students organise academic tasks, monitor completion, focus using a Pomodoro timer, and save quick notes.

## 2. Main features
- Add study tasks with a subject and due date.
- Mark tasks as completed or pending.
- Filter tasks: All, Pending, and Completed.
- Delete individual tasks or clear all completed tasks.
- Dashboard statistics: completed tasks, pending tasks, and overall progress.
- Pomodoro focus timer (25-minute focus session and 5-minute break).
- Quick notes that save automatically.
- Responsive layout for desktop, tablet, and mobile screens.
- Data persistence using browser `localStorage`.

## 3. Project files
- `index.html` — page structure and content.
- `style.css` — dark premium theme, layout, and responsive styling.
- `script.js` — task management, statistics, timer, notes, and local storage.

## 4. How to run
1. Extract the ZIP file.
2. Open the `student_study_planner` folder.
3. Double-click `index.html`, or open it in Chrome, Edge, or Firefox.
4. Internet is needed only for the optional Google Fonts. The planner features work without it.
5. Add a task, mark it complete, try the filters, use the focus timer, and type a note to demonstrate the project.

No installation, server, or database is required.

## 5. How it works
### HTML
The HTML file defines the sidebar, dashboard, statistic cards, task form and list, focus timer, and notes area. Semantic sections and labels make the interface easier to understand and use.

### CSS
CSS variables define the dark colour palette. Flexbox and CSS Grid organise the interface. Media queries adapt the layout for smaller screens. Transitions provide visual feedback.

### JavaScript
JavaScript listens for user actions and updates the page:
- Tasks are stored as objects in an array and rendered into the task list.
- `localStorage` saves tasks and notes in the current browser.
- Dashboard statistics are calculated from the task array.
- The timer uses `setInterval()` to count down once per second.
- Event delegation handles task completion and deletion.

## 6. Testing checklist
- [ ] Add a task with a title, subject, and due date.
- [ ] Check that the task appears in the list.
- [ ] Mark it completed and confirm the statistics update.
- [ ] Test All, Pending, and Completed filters.
- [ ] Delete a task and clear completed tasks.
- [ ] Refresh the page and confirm tasks and notes remain saved.
- [ ] Start, pause, and reset the focus timer.
- [ ] Resize the browser to check the mobile layout.

## 7. Limitations and future scope
This version stores information only in the browser where it was entered. It does not have user accounts or cloud synchronisation. Future versions could add login, cloud storage, calendar integration, reminders, subject-wise charts, and a weekly timetable.

## 8. Conclusion
StudySpace demonstrates how HTML, CSS, and JavaScript can be combined to build a useful, interactive, responsive web application. It encourages better time management and organised study habits.

## 9. Viva questions with short answers
1. **What is HTML?** HTML is the markup language used to structure web-page content.
2. **What is CSS?** CSS controls the appearance and layout of HTML elements.
3. **What is JavaScript?** JavaScript adds behaviour and interactivity to web pages.
4. **What is the DOM?** The Document Object Model represents a web page as objects that JavaScript can access and modify.
5. **What is an event listener?** It runs a function in response to an event such as a click or form submission.
6. **What is localStorage?** It is browser storage that keeps key-value data after a page is refreshed.
7. **What is a responsive website?** A website whose layout adapts to different screen sizes.
8. **What is the Pomodoro technique?** A time-management method that alternates focused work intervals with short breaks.
9. **What does `setInterval()` do?** It repeatedly runs a function after a specified time interval.
10. **Why is `preventDefault()` used on the form?** It stops the browser's default form submission/reload so JavaScript can process the form.

## 10. Student details to fill before submission
- Student name: ______________________________
- Roll number: _______________________________
- Class/section: ______________________________
- Submitted to: Mr. Prabhat Kumar
- Subject: Multimedia Systems (3IBCA504)
