# 🏴‍☠️ Voyage Planner – Pirate Edition

A pirate-themed productivity and self-reflection application built using React. The application transforms daily planning into a voyage where users complete tasks, record daily wisdom, and track their journey through a 30-day history system.

---

## ✨ Features

### 📜 Dashboard

* Displays a daily wisdom quote.
* Shows the current date automatically using the user's system date.
* Profile section for user information.

### ⚓ Task Management

* View all daily tasks.
* Mark tasks as completed or not completed.
* Visual feedback for task completion status.
* Automatic tracking of completed and incomplete tasks.

### 🖋 Wisdom Journal

* Write a daily wisdom quote, shloka, lesson, or reflection.
* Saved using Local Storage.
* Automatically displayed on the Dashboard.

### 📚 History System

* Stores daily journey records.
* Records:

  * Date
  * Wisdom Quote
  * Task Completion Status
  * Incomplete Tasks
* View historical entries using the feather pen.
* Delete specific history entries.

### 📖 Final Voyage Page

* Complete the daily journey.
* Return to the Welcome Page and begin a new voyage.

---

## 🛠 Technologies Used

### Frontend

* React.js
* React Router DOM
* JavaScript (ES6+)
* HTML5
* CSS3
* Tailwind CSS

### Storage

* Browser Local Storage

### Development Tooling

* Vite

---

## 📂 Project Structure

src/

├── assets/

│ ├── backgrounds/

│ ├── icons/

│

├── components/

│ ├── navbar/

│ ├── footer/

│ ├── shared/

│ ├── tasks/

│ ├── wisdom/

│ ├── history/

│ └── modals/

│

├── data/

│ └── tasksData.js

│

├── layouts/

│ └── FullscreenLayout.jsx

│

├── pages/

│ ├── WelcomePage.jsx

│ ├── DashboardPage.jsx

│ ├── TasksPage.jsx

│ ├── WisdomPage.jsx

│ ├── HistoryPage.jsx

│ └── FinalPage.jsx

│

├── routes/

│ └── AppRoutes.jsx

│

├── App.jsx

└── main.jsx

---

## 🚀 Installation

Clone the repository:

git clone https://github.com/your-username/Voyage-Planner-Pirate-Edition.git

Move into the project folder:

cd Voyage-Planner-Pirate-Edition

Install dependencies:

npm install

Run the development server:

npm run dev

Open:

http://localhost:5173

---

## 🧠 Main Logic Files

### Routing

src/routes/AppRoutes.jsx

Handles navigation between all pages.

### Task System

src/components/tasks/TaskTable.jsx

Responsible for:

* Task status updates
* Completion checks
* Local Storage updates

### Wisdom System

src/components/wisdom/WisdomJournal.jsx

Handles:

* User wisdom input
* Daily quote storage

### History System

src/components/history/HistoryBook.jsx

Handles:

* History records
* Date selection
* Feather button interactions

### History Details

src/components/history/HistoryDetailModal.jsx

Displays:

* Wisdom Quote
* Task Status
* Incomplete Tasks

### Dashboard Wisdom Display

src/components/shared/QuoteSection.jsx

Displays:

* User wisdom quote
* Default Bhagavad Gita shloka

---

## 💾 Local Storage Keys

The project uses Local Storage to persist data.

dailyWisdom

Stores the current wisdom quote.

tasks

Stores task completion status.

history

Stores all historical daily records.

---

## 🎨 Theme

The application follows a pirate voyage theme.

Journey Flow:

Welcome Page
↓
Dashboard
↓
Tasks
↓
Wisdom Journal
↓
Final Voyage
↓
History Tracking

---

## 👨‍💻 Author

Rudra Chauhan

B.Tech Computer Science Engineering

GSFC University

---

## 🌟 Future Improvements

* User Authentication
* Cloud Database Integration
* Mobile Responsive Design
* Progress Analytics Dashboard
* Achievement Badges
* AI-Powered Wisdom Suggestions
* Backend Integration
* Daily Streak System

---

"Every completed task is a step forward in the voyage."
