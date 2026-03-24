# Job Application Tracker

A full-stack, responsive web application designed for job seekers and college students to manage their job applications efficiently. Built with modern web technologies, it provides a clean, personalized dashboard and simple tracking tools to help organize your career search.

## Features
- **User Authentication**: Secure register/login functionality with hashed passwords and JWT-based session management.
- **Personalized Dashboard**: A visually rich dashboard summarizing application statistics (total, interviews, offers, rejections).
- **Application Tracking**: Create, Read, Update, and Delete (CRUD) applications. Log relevant details such as company, salary expectation, and interview notes.
- **Search & Filtering**: Real-time search by company or role and advanced filtering based on the application status.
- **Sorting**: Order applications by date or alphabetically by company name.
- **Responsive & Modern UI**: A sleek, dark-mode glassmorphism design with a focus on UI/UX, keeping standard industry patterns.

## Tech Stack
- **Frontend**: React (Vite setup), React Router, Lucide React (Icons), Vanilla CSS
- **Backend**: Python, Flask, Flask-SQLAlchemy, Flask-JWT-Extended, Flask-Cors
- **Database**: SQLite
- **Architecture**: REST API

## Project Structure
```
Job Track App/
├── backend/
│   ├── app.py             # Main Flask application and API routes
│   ├── models.py          # SQLAlchemy SQLite database models
│   ├── requirements.txt   # Python dependencies
│   └── jobtracker.db      # SQLite database (auto-generated)
├── frontend/
│   ├── index.html         # Vite application entry point
│   ├── src/               # React components, pages, context, and styles
│   ├── package.json       # Node.js dependencies
│   └── vite.config.js     # Vite configuration
└── README.md
```

## Setup & Execution

### 1. Backend Setup
Navigate to the `backend` folder:
```bash
cd backend
```
Install the required dependencies:
```bash
pip install -r requirements.txt
```
Run the Flask API server. It will automatically create the SQLite database `jobtracker.db` when started.
```bash
python app.py
```
> The backend server runs by default on `http://127.0.0.1:5000/`

### 2. Frontend Setup
Open a new terminal and navigate to the `frontend` folder:
```bash
cd frontend
```
Install all Node.js dependencies:
```bash
npm install
```
Start the React development server:
```bash
npm run dev
```
> The frontend application runs by default on `http://localhost:5173/`

## Resume Bullet Points
If you're including this project on your resume, here are a few bullet points you can use or adapt:
- Built a full-stack Job Application Tracker utilizing React for a dynamic frontend, Flask for a RESTful backend API, and SQLite for secure data management.
- Implemented robust user authentication using Flask-JWT-Extended and password hashing (Werkzeug), ensuring secure sessions and personalized data access.
- Designed a responsive, modern dark-mode user interface with custom CSS, focusing on clean UX, micro-animations, and data visualization. 
- Integrated real-time search, robust CRUD operations, and multi-field sorting algorithms to efficiently manage and review large datasets of applications.
- Engineered dynamic dashboard analytics, transforming application statuses into actionable insights to help identify interviewing trends and success rates.

## Screenshots Description
When showcasing this application on GitHub or a portfolio, you should capture:
1. **Login & Registration Pages**: Highlight the centered glassmorphism box against a radial gradient backdrop, representing the secure gateway.
2. **Dashboard Overview**: Capture the four visual indicator cards pointing out the statistics of Total Applications vs. Offers.
3. **Application List**: Take a screenshot of the grid/list displaying badges applied to different application states (e.g. Assessment in yellow, Offer in green).
4. **New Application Modal**: Present the simple and clean modal with its form input fields ensuring user data input validation.
