# Windsurf Learning App

A gamified web application for learning how to use Windsurf, built with vanilla HTML, CSS, and JavaScript following Dell Design System guidelines. Now includes a backend with user authentication and progress saving!

## Features

- **User Authentication**: Register and login to save your progress
- **Progress Tracking**: XP, levels, streaks, badges, and achievements saved to database
- **Quest System**: Complete learning quests to earn XP and badges
- **Dell Design System Styling**: Modern, professional UI following Dell's design principles
- **Responsive Design**: Works on desktop and mobile devices
- **Backend API**: Python/Flask server with SQLite database

## Project Structure

```
windsurf-learning-app/
├── index.html      # Main HTML structure
├── styles.css      # Dell Design System inspired styles
├── script.js       # JavaScript functionality
├── app.py          # Backend server (Flask)
├── requirements.txt # Python dependencies
└── README.md       # This file
```

## Setup Instructions

### Prerequisites

You need Python installed on your system to run the backend. Since you already have Python 3.14.3 installed, you're ready to go!

### Running the Application

#### Step 1: Install Python Dependencies

Navigate to the project directory and install Python packages:

```bash
cd "C:\Users\Ryan_Adkins\OneDrive - Dell Technologies\5 Windsurf\windsurf-learning-app"
pip install -r requirements.txt
```

#### Step 2: Start the Backend Server

```bash
python app.py
```

The server will start on `http://localhost:3000`

#### Step 3: Open the Application

Open your web browser and navigate to: `http://localhost:3000`

## Using the Application

### Authentication

- **Register**: Click the "Register" tab, enter your username, email, and password
- **Login**: Click the "Login" tab, enter your username and password
- **Logout**: Click the "Logout" button in the header

### Quest System

- Browse available quests in the Wave Board
- Filter quests by category (Paddle Out, PRD Swells, Prototype Tubes, Big Wave Riding)
- Select a quest to view objectives
- Complete all objectives and click "Complete Quest" to earn XP
- Earn badges and achievements as you progress

### Progress Tracking

- Your progress is automatically saved to the database
- XP, level, streak, completed quests, badges, and achievements persist between sessions
- Progress is loaded automatically when you login

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login with username and password

### Progress
- `GET /api/progress` - Get user progress (requires authentication)
- `POST /api/progress` - Save user progress (requires authentication)

### User
- `GET /api/user/profile` - Get user profile (requires authentication)

## Dell Design System Guidelines

This application follows Dell Design System principles:
- **Color Palette**: Uses Dell brand colors (blue, gray, white)
- **Typography**: Clean, professional font stack
- **Spacing**: Consistent spacing system for visual harmony
- **Components**: Card-based layout with hover effects
- **Accessibility**: Clear visual hierarchy and readable text

For more information, visit: https://www.delldesignsystem.com/

## Learning Objectives

Use this project to practice:
- HTML structure and semantic markup
- CSS styling and responsive design
- JavaScript event handling and async/await
- DOM manipulation
- RESTful API design
- User authentication with JWT
- Database operations with SQLite
- Following design system guidelines

## Backend Technologies

- **Flask**: Web framework for Python
- **SQLite**: Lightweight database for user data and progress (built into Python)
- **PyJWT**: JSON Web Tokens for authentication
- **bcrypt**: Password hashing for security
- **Flask-CORS**: Cross-Origin Resource Sharing support

## Security Notes

- Change the SECRET_KEY in `app.py` for production use
- Use environment variables for sensitive configuration
- Implement rate limiting for production
- Add HTTPS for production deployments

## License

This is a learning project. Feel free to modify and use as needed.
