# AI Resume Analyzer

An AI-powered web application that analyzes resumes and provides a resume score, detailed feedback, and suggestions to help users improve their resumes.

## Features

- Upload resumes in PDF format.
- Extract text from uploaded resumes.
- Analyze resume content using AI.
- Generate a resume score.
- Provide suggestions for improvement.
- Display analysis results through a user-friendly dashboard.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Java
- Spring Boot
- REST APIs

**Database**
- MySQL

**AI Integration**
- Google Gemini API

## Project Structure

```text
AI-Resume-Analyzer/
├── backend/
├── frontend/
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/soniyaBagade/AI-Resume-Analyzer.git
```

### 2. Run the Backend

- Configure your MySQL database.
- Use `application-example.properties` as a template to create your local `application.properties`.
- Configure your database credentials and Gemini API key.
- Start the backend:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

## Security

API keys and database credentials should be configured locally and must not be committed to GitHub.

## Author

Software Developer | Java Full Stack Development

## GitHub Repository

https://github.com/soniyaBagade/AI-Resume-Analyzer

## Application Screenshots

### 1. Homepage
![Homepage](screenshots/homepage.png)

### 2. Resume Upload
![Resume Upload](screenshots/resume-upload.png)

### 3. AI Analysis Results
![AI Analysis Results](screenshots/analysis-results1.png)

### 4. AI Analysis Suggestions
![AI Analysis Suggestions](screenshots/analysis-results2.png)