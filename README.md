
JobTrack – Job Search Intelligence

A personal job-search management dashboard that helps job seekers organize applications, track progress, and monitor career opportunities.

1. Overview

JobTrack is designed to solve a common problem faced by job seekers: managing multiple job applications without losing track of companies, positions, dates, and application statuses.

Instead of using spreadsheets or scattered notes, users can manage their job search from one centralized dashboard.

The application is built using HTML, CSS, and vanilla JavaScript, with browser localStorage for data persistence.

2. Features
Add new job applications.
Edit and delete applications.
Track company names and job positions.
Record application dates and statuses.
Add personal notes.
Search applications by company or position.
Filter applications by status.
Sort applications by date or company.
View application statistics.
Calculate application response rate.
View job-search health score.
Identify applications needing follow-up.
Export application records to CSV.
Automatically save data using localStorage.
Responsive dark-themed interface.
3. Technology Stack
Technology	Purpose
HTML5	Application structure and interface
CSS3	Styling, layout, and responsive design
JavaScript (ES6+)	Application logic and interactivity
Browser localStorage	Client-side data persistence
Browser Blob API	CSV file generation and download

No frontend framework, backend server, or external database is used.

4. Project Architecture

JobTrack follows a simple client-side architecture. The application is divided into three main frontend files, with browser localStorage handling data persistence.

Application Components

index.html – Presentation Layer

Defines the application's structure, including:

Dashboard and statistics.
Application management table.
Search, filter, and sorting controls.
Add and edit application modal.
Navigation and analytics sections.

style.css – Styling Layer

Handles:

Dark-themed interface.
Dashboard layout.
Responsive styling.
Application table and status badges.
Modal and form presentation.

script.js – Application Logic Layer

Handles:

Application creation, reading, updating, and deletion.
Form validation.
Application search and filtering.
Sorting application records.
Dashboard statistics and calculations.
Follow-up identification.
CSV export.
localStorage loading and saving.
Error handling and notifications.

localStorage – Persistence Layer

Application records are stored in the browser using the storage key:

jobtrack_applications

The application loads saved records during initialization and updates localStorage whenever records are added, edited, or deleted.

Data Flow
The application initializes when the browser loads the page.
JavaScript retrieves saved records from localStorage.
Stored records are parsed and validated.
Valid records are loaded into the application state.
The dashboard displays applications and calculated statistics.
User actions update the application state.
Updated records are saved back to localStorage.
The dashboard is rendered again to reflect the changes.

All application data processing happens in the browser. No backend API or remote database is involved.

5. Project Structure
text
JobTrack/
│
├── index.html
├── style.css
├── script.js
└── README.md

6. Technical Decisions
HTML, CSS, and Vanilla JavaScript

Standard frontend technologies were chosen instead of a framework.

This keeps the application lightweight, avoids unnecessary dependencies, and demonstrates core JavaScript concepts such as DOM manipulation, event handling, array methods, validation, and data management.

localStorage Instead of a Backend

Browser localStorage was selected because JobTrack is designed as a personal job-search management tool.

It provides persistent browser-side storage without requiring:

A backend server.
Database configuration.
User authentication.
External API integration.
Separate HTML, CSS, and JavaScript Files

Keeping the structure, styling, and application logic separate makes the project easier to understand, maintain, and modify.

Client-Side CSV Export

CSV export is implemented using JavaScript's Blob API and browser download functionality.

This allows users to download their application records without sending data to an external service.

Client-Side Statistics

Application statistics are calculated directly from the saved application records.

This avoids unnecessary backend processing and keeps the dashboard responsive.

7. Prerequisites

The following are required to run the project:

A modern web browser with JavaScript enabled.
Git 2.30 or later for cloning the repository.

Recommended development tools:

Visual Studio Code.
Live Server extension for Visual Studio Code.

Runtime requirements:

No Node.js installation is required.
No npm or other package manager is required.
No build tools or compilation steps are required.

Browser compatibility target:

The application uses modern browser APIs, including:

ES6+ JavaScript.
localStorage.
Blob.
URL.createObjectURL().
DocumentFragment.
Element.replaceChildren().

Use a modern version of Chrome, Firefox, Edge, or Safari that supports these APIs.

8. Installation and Setup
Step 1: Clone the repository

Open a terminal and run:

bash
git clone https://github.com/eemank/Jobtracker.git

Step 2: Navigate to the project folder
bash
cd Jobtracker

Step 3: Open the project

Open the JobTrack folder in Visual Studio Code or another code editor.

Step 4: Start the application

Option A: Using Live Server (Recommended)

Open Visual Studio Code.
Install the Live Server extension if it is not already installed.
Open index.html.
Right-click inside the file.
Select Open with Live Server.

Option B: Using Python

If Python 3.8 or later is installed, run:

bash
python -m http.server 8000


Then open:

text
http://localhost:8000


The JobTrack dashboard should now be available in your browser.

No dependency installation, build command, or backend startup is necessary.

9. Environment Variables

JobTrack does not require environment variables.

Configuration	Required	Details
API keys	No	No external APIs are used
Database credentials	No	No external database
Environment variables	No	No environment configuration required
Backend configuration	No	Entire application runs in the browser

There are no external service secrets or credentials required to run the project.

10. How to Use
Open JobTrack in your browser.
Click Add Application.
Enter the company name and job position.
Select the application date and status.
Add optional notes.
Save your application.
Manage applications using Edit and Delete.
Search, filter, and sort your records.
View application statistics in the dashboard.
Export your records as a CSV file.
11. Data Storage and Persistence

JobTrack uses browser localStorage to store application information.

The storage key is:

jobtrack_applications

Application records are serialized into JSON before being saved.

When the application starts:

Saved data is retrieved from localStorage.
JSON data is parsed.
Records are checked for valid IDs, company names, positions, dates, and statuses.
Valid records are loaded into the dashboard.

When an application is added, edited, or deleted, the updated records are saved to localStorage.

The application also handles storage errors and attempts to restore the previous in-memory data if a save operation fails.

Important Storage Limitations
Data remains available in the same browser and website origin.
Data is not automatically synchronized between devices or browsers.
Clearing browser storage can permanently remove saved records.
There is no cloud backup or account-based recovery.
12. Failure and Empty States

The application includes handling for several failure and empty conditions.

Empty States
Empty application lists.
No matching search results.
No applications available for CSV export.
Form Validation
Missing company information.
Missing job position.
Invalid application dates.
Future application dates.
Invalid application statuses.
Excessively long company names, positions, or notes.
Storage Handling
Unavailable browser storage.
Malformed stored JSON.
Invalid stored records.
Failed storage writes.
Record Management
Missing records during editing.
Missing records during deletion.
Confirmation before deleting an application.

These conditions are handled through validation, notifications, and fallback behaviour where implemented.

13. Deliberately Not Implemented

The current version focuses on personal job application management.

The following features are intentionally excluded:

User authentication and accounts.
Cloud database and synchronization.
AI-powered resume analysis.
Automatic job listing collection.
Automated email notifications.
Recruiter communication.
Real-time job market analysis.
Multi-user collaboration.

These features may be considered for future development.

14. Known Issues and Limitations

The current version has the following limitations:

Application data is stored only in the user's browser.
There is no cloud backup or cross-device synchronization.
Clearing browser storage may remove saved application records.
There is no automated testing suite.
Follow-up identification is based on applications with an Applied status that are at least seven days old; it does not send reminders.
The job-search health score is a simple calculation based on active applications and follow-ups, not an assessment of actual employment prospects.
Malformed stored JSON triggers an error notification and returns an empty in-memory list; the corrupted stored value is not automatically repaired.

No other known issues are currently documented. This does not guarantee that the application is free of bugs.

15. Privacy

Application records are stored locally in the browser.

The current version does not send personal application data to a remote server.

There is no account registration, remote database, or cloud synchronization.

16. Future Improvements

Potential future enhancements include:

AI-powered job description analysis.
Resume-to-job matching.
Automated follow-up reminders.
Interview preparation assistant.
Advanced career analytics.
Cloud synchronization.
Automated application testing.
17. Project Purpose

JobTrack was developed as a practical frontend development project to demonstrate:

HTML and CSS fundamentals.
JavaScript and DOM manipulation.
CRUD operations.
Form validation.
Browser storage.
Data filtering and sorting.
Dashboard statistics.
CSV generation.
Responsive interface design.

JobTrack – Your Job Search, Made Smarter.
