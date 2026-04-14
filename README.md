# LearnFlow - Course Progress Tracking System

A modern, full-stack application designed to track learning progress, manage courses, and provide detailed analytics for students and administrators.

## 🚀 Key Features
- **Real-Time Study Tracking**: Heartbeat-based time logging (every 60 seconds) that updates the dashboard graph within 1-2 minutes.
- **Interactive Dashboard**: High-fidelity line charts for weekly engagement and pulse metrics.
- **Granular Progress**: Video-level completion tracking (fallback to module-level for text courses).
- **Role-Based Access**: Separate specialized dashboards for Students and Administrators.
- **Modern UI**: Dark-themed, premium design built with React, Vite and Tailwind CSS.

## 🛠️ Technology Stack
- **Backend**: Java 25, Spring Boot 4.0.5, Spring Security, JWT, Hibernate, **PostgreSQL**.
- **Frontend**: Vite, React 19, Tailwind CSS 4, Axios, Chart.js.

## 📋 Prerequisites
- **Java**: JDK 25 or higher.
- **Node.js**: LTS version recommended.
- **Database**: PostgreSQL (Ensure `learnflow_db` exists).

## 🏃 Getting Started

### 1. Database Setup
Ensure you have a local PostgreSQL instance running. 
Create the database:
```sql
CREATE DATABASE learnflow_db;
```
Defaults: Username `postgres`, Password `postgres`.

### 2. Run the Backend
Navigate to the `backend` directory and start the Spring Boot application.
```bash
cd backend
./mvnw spring-boot:run
```
The API will be available at `http://localhost:8081`.

### 3. Run the Frontend
Navigate to the `frontend` directory and start the development server.
```bash
cd frontend
npm install
npm run dev
```

## 🔐 Default Credentials
The application seeds these accounts on the first run:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@coursetrack.com` | `Student@123` |
| **Admin** | `admin@learnflow.com` | `admin123` |

## 📁 Project Structure
- `backend/`: Spring Boot Java application (API, Security, Persistence).
- `frontend/`: React + Vite application (Dashboard, Catalog, Video Tracking).
- `.gitignore`: Unified repository exclusion rules.
