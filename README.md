# My Body, My Machine

**My Body, My Machine** is an interactive educational web application designed to help children learn the structure of the human body through exploration and gamified learning.

The platform combines a **learning environment**, **interactive quizzes**, and a **progress tracking system**, allowing students to study human organs while teachers monitor their progress and provide personalized learning suggestions.

---

## Project Overview

The application transforms the study of human anatomy into an engaging digital experience.

The system supports two main types of users:

- **Students** – explore educational content and play knowledge-testing games.
- **Teachers** – monitor student progress and provide personalized learning suggestions.

---

## Features

### User Management
- Secure authentication using **username and password**
- Role-based access (**Student / Teacher**)
- Account registration
- Login and logout functionality

### Student Module

#### Learning Environment
- Organ selection menu (brain, heart, lungs, liver, kidneys, etc.)
- Informational pages for each organ
- Educational visual layout designed for children
- Learning suggestions provided by teachers

#### Educational Game
Students test their knowledge through an interactive quiz:

- Identify organs highlighted on a human body silhouette
- Select the correct organ name
- Choose correct statements about the organ
- Submit answers for evaluation

After submitting answers the system provides **visual feedback**:
- ✔ correct answers
- ❌ incorrect answers

At the end of the game the student receives a **final score**.

### Performance Tracking

Students can track their progress using:

- Score history
- Performance statistics
- Achievement badges

Badge categories include:
- Progress
- Performance
- Discovery
- Motivation
- Rare achievements

### Teacher Module

Teachers can monitor and guide students by:

- Viewing student profiles
- Checking score history
- Viewing earned badges
- Sending personalized learning suggestions

Suggestions appear directly in the student learning interface.

---

## System Architecture

The application follows a **client–server architecture**.

### Frontend
- React
- JavaScript (ES6+)
- JSX components
- CSS styling
- React Router

### Backend
- Java
- Spring Boot
- REST API architecture

Backend responsibilities include:

- authentication
- business logic
- score management
- badge management
- teacher–student relationships
- learning suggestions

---

## Database

The system uses a relational database such as:

- **MySQL**
- **PostgreSQL**

Main tables include:

- `Users`
- `Organs`
- `Scores`
- `Badges`
- `TeacherStudentLink`
- `Suggestions`

---

## Design Pattern

The project implements the **Singleton Design Pattern**.

The `GameSessionManager` class manages the current game session and ensures a single instance controls:

- current user
- current score
- current organ index
- game progression

---

## Technologies Used

- React
- JavaScript
- Spring Boot
- Java
- MySQL / PostgreSQL
- REST APIs
- CSS

---

## Future Improvements

Possible future improvements include:

- Offline learning mode
- Additional organ modules
- Leaderboard system
- Extended gamification features