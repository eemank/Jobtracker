
# JobTrack – Job Search Intelligence

A personal job-search management dashboard that helps job seekers organize applications, track progress, and monitor career opportunities.

## Overview

JobTrack is designed to solve a common problem faced by job seekers: managing multiple job applications without losing track of companies, positions, dates, and application statuses.

Instead of using spreadsheets or scattered notes, users can manage their job search from one centralized dashboard.

## Features

- Add new job applications.
- Edit and delete applications.
- Track company names and job positions.
- Record application dates and statuses.
- Add personal notes.
- Search applications by company or position.
- Filter applications by status.
- Sort applications by date or company.
- View application statistics.
- Calculate application response rate.
- View job-search health score.
- Identify applications needing follow-up.
- Export application records to CSV.
- Automatically save data using LocalStorage.
- Responsive dark-themed interface.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Browser LocalStorage

## Project Structure

```text
JobTrack/
│
├── index.html
├── style.css
├── script.js
```

## Installation and Setup

1. Clone this repository:

   git clone https://github.com/eemank/Jobtracker

2. Open the project folder in Visual Studio Code.

3. Open index.html in your browser.

Alternatively, install the Live Server extension in VS Code and select Open with Live Server.

## How to Use

1. Open JobTrack.
2. Click Add Application.
3. Enter the company name and job position.
4. Select the application date and status.
5. Add optional notes.
6. Save your application.
7. Manage applications using Edit and Delete.
8. Search, filter, and sort your records.
9. Export your records as a CSV file.

## Data Storage

JobTrack uses browser LocalStorage to store application information.

Data remains available after refreshing the page in the same browser and website origin.

No external database is currently required.

## Failure and Empty States

The application includes handling for:

- Empty application lists.
- No matching search results.
- Missing company or position information.
- Invalid application dates.
- Future application dates.
- Invalid application statuses.
- Unavailable browser storage.
- Malformed stored data.
- Missing records during editing or deletion.

## Deliberately Not Implemented

The current version focuses on personal job application management.

The following features are intentionally excluded:

- User authentication and accounts.
- Cloud database and synchronization.
- AI-powered resume analysis.
- Automatic job listing collection.
- Automated email notifications.
- Recruiter communication.
- Real-time job market analysis.
- Multi-user collaboration.

These features may be considered for future development.

## Privacy

Application records are stored locally in the browser. The current version does not send personal application data to a remote server.

## Future Improvements

- AI-powered job description analysis.
- Resume-to-job matching.
- Automated follow-up reminders.
- Interview preparation assistant.
- Career analytics.
- Cloud synchronization.

## Project Purpose

JobTrack was developed as a practical frontend development project to demonstrate HTML, CSS, JavaScript, CRUD operations, form validation, browser storage, and responsive design.

---

**JobTrack – Your Job Search, Made Smarter.**
