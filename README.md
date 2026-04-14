# LearnFlow - Course Progress Tracking System

A modern, full-stack application designed to track learning progress, manage courses, and provide detailed analytics for students and administrators.

## 🚀 Features
- **Interactive Dashboard**: Track hours spent, courses in progress, and module completion.
- **Course Management**: Detailed module-level tracking.
- **Role-Based Access**: Separate experiences for Students and Administrators.
- **Analytics**: Visualized learning patterns using Chart.js.
- **Modern UI**: Dark-themed, premium design built with Vite and Tailwind CSS.

## 🛠️ Technology Stack
- **Backend**: Java 25, Spring Boot 4.0.5, Spring Security, JWT, Hibernate, H2 Database.
- **Frontend**: Vite, React 19, Tailwind CSS 4, Axios, Chart.js.

## 📋 Prerequisites
- **Java**: JDK 25 or higher.
- **Node.js**: LTS version recommended.
- **Maven**: (Provided via `./mvnw` wrapper).

## 🏃 Getting Started

### 1. Set Up Environment Variables
Ensure your `JAVA_HOME` is correctly set to the root of your JDK 25 installation.

**PowerShell (Current Session):**
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-25.0.2"
```

**Permanent (Windows):**
```powershell
setx JAVA_HOME "C:\Program Files\Java\jdk-25.0.2"
```

### 2. Run the Backend
Navigate to the `backend` directory and start the Spring Boot application.
```bash
cd backend
./mvnw spring-boot:run
```
The API will be available at `http://localhost:8081`.

### 3. Run the Frontend
Navigate to the `frontend` directory, install dependencies, and start the development server.
```bash
cd frontend
npm install
npm run dev
```
The application will be accessible at `http://localhost:5173`.

## 🔐 Default Credentials
The database is pre-seeded with the following test accounts:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@coursetrack.com` | `Student@123` |
| **Admin** | `admin@coursetrack.com` | `Admin@123` |

## 📁 Project Structure
- `backend/`: Spring Boot Java application.
- `frontend/`: Vite + Tailwind CSS frontend application.
- `README.md`: This documentation.
