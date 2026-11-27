# Classroom Feedback System

A web-based application designed to simplify the process of collecting, managing, and analysing student classroom feedback.

## Project Overview

The Classroom Feedback System provides a simple platform where teachers can create feedback sessions and students can submit their feedback using a unique session ID.

Teachers can view submitted feedback, ratings, and basic analytics through a dashboard.

## Features

- **Teacher Dashboard:** Create and manage feedback sessions.
- **Unique Session ID:** Automatically generates a unique ID for every feedback session.
- **Student Feedback:** Students can submit ratings and comments.
- **Feedback Management:** View feedback submitted for individual sessions.
- **Basic Analytics:** Displays total responses and average ratings.
- **Data Storage:** Stores session and feedback information in JSON format.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| JSON | Data storage |

## Project Structure

```text
classroom-feedback-system/
│
├── data/
│   └── feedback.json
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ackerman0017/classroom-feedback-system-eranna.git
```

### 2. Navigate to the Project Directory

```bash
cd classroom-feedback-system-eranna
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
node server.js
```

### 5. Open in Browser

Visit:

```text
http://localhost:3000
```

## Application Workflow

1. The teacher creates a feedback session by entering their name and subject.
2. The system generates a unique session ID.
3. Students enter the session ID to access the feedback form.
4. Students submit ratings and comments.
5. The backend processes and stores the submitted feedback.
6. Teachers view feedback and basic analytics through the dashboard.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/sessions` | Retrieve all feedback sessions |
| POST | `/api/sessions` | Create a new feedback session |
| POST | `/api/feedback` | Submit student feedback |
| GET | `/api/sessions/:id/feedback` | Retrieve feedback for a session |

## Future Improvements

- Implement teacher and student authentication.
- Integrate MongoDB for database management.
- Add graphical feedback analytics.
- Implement role-based access control.
- Add feedback export functionality.

## Author

**Eranna U**

Information Science and Engineering Student  
University of Visvesvaraya College of Engineering (UVCE)

GitHub: https://github.com/Ackerman0017

---

*Developed as a learning project to understand frontend development, backend APIs, and data management.*