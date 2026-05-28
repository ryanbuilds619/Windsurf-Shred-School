from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import bcrypt
import jwt
import datetime
import json
import os

app = Flask(__name__)
CORS(app)

# Configuration
SECRET_KEY = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')
DATABASE = os.environ.get('DATABASE_PATH', 'windsurf.db')
JWT_EXPIRATION_HOURS = 24 * 7  # 7 days

# Database Setup
def init_db():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    
    # Users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # User progress table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS user_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            totalXP INTEGER DEFAULT 0,
            level INTEGER DEFAULT 1,
            currentXP INTEGER DEFAULT 0,
            xpToNextLevel INTEGER DEFAULT 100,
            streak INTEGER DEFAULT 0,
            lastActiveDate TEXT,
            completedQuests TEXT DEFAULT '[]',
            earnedBadges TEXT DEFAULT '[]',
            achievements TEXT DEFAULT '[]',
            activeQuest TEXT,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    conn.commit()
    conn.close()

def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def token_required(f):
    def decorator(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({'error': 'Access token required'}), 401
        
        try:
            # Remove 'Bearer ' prefix if present
            if token.startswith('Bearer '):
                token = token[7:]
            
            data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            current_user_id = data['user_id']
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token has expired'}), 403
        except jwt.InvalidTokenError:
            return jsonify({'error': 'Invalid token'}), 403
        
        return f(current_user_id, *args, **kwargs)
    
    decorator.__name__ = f.__name__
    return decorator

# Auth Routes

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    
    if not username or not email or not password:
        return jsonify({'error': 'All fields are required'}), 400
    
    if len(password) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400
    
    try:
        # Hash password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Insert user
        cursor.execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            (username, email, hashed_password.decode('utf-8'))
        )
        user_id = cursor.lastrowid
        
        # Create progress record
        cursor.execute(
            'INSERT INTO user_progress (user_id) VALUES (?)',
            (user_id,)
        )
        
        conn.commit()
        conn.close()
        
        # Generate token
        token = jwt.encode({
            'user_id': user_id,
            'username': username,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=JWT_EXPIRATION_HOURS)
        }, SECRET_KEY, algorithm='HS256')
        
        return jsonify({
            'message': 'User registered successfully',
            'token': token,
            'user': {'id': user_id, 'username': username, 'email': email}
        }), 201
        
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Username or email already exists'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({'error': 'Username and password are required'}), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM users WHERE username = ?', (username,))
        user = cursor.fetchone()
        conn.close()
        
        if not user:
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Check password
        if bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
            # Generate token
            token = jwt.encode({
                'user_id': user['id'],
                'username': user['username'],
                'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=JWT_EXPIRATION_HOURS)
            }, SECRET_KEY, algorithm='HS256')
            
            return jsonify({
                'message': 'Login successful',
                'token': token,
                'user': {'id': user['id'], 'username': user['username'], 'email': user['email']}
            }), 200
        else:
            return jsonify({'error': 'Invalid credentials'}), 401
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Progress Routes

@app.route('/api/progress', methods=['GET'])
@token_required
def get_progress(user_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM user_progress WHERE user_id = ?', (user_id,))
        progress = cursor.fetchone()
        conn.close()
        
        if not progress:
            return jsonify({'error': 'Progress not found'}), 404
        
        # Parse JSON fields
        result = {
            'totalXP': progress['totalXP'],
            'level': progress['level'],
            'currentXP': progress['currentXP'],
            'xpToNextLevel': progress['xpToNextLevel'],
            'streak': progress['streak'],
            'lastActiveDate': progress['lastActiveDate'],
            'completedQuests': json.loads(progress['completedQuests'] or '[]'),
            'earnedBadges': json.loads(progress['earnedBadges'] or '[]'),
            'achievements': json.loads(progress['achievements'] or '[]'),
            'activeQuest': json.loads(progress['activeQuest']) if progress['activeQuest'] else None
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/progress', methods=['POST'])
@token_required
def save_progress(user_id):
    try:
        data = request.get_json()
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            UPDATE user_progress 
            SET totalXP = ?, level = ?, currentXP = ?, xpToNextLevel = ?,
                streak = ?, lastActiveDate = ?, completedQuests = ?,
                earnedBadges = ?, achievements = ?, activeQuest = ?
            WHERE user_id = ?
        ''', (
            data.get('totalXP', 0),
            data.get('level', 1),
            data.get('currentXP', 0),
            data.get('xpToNextLevel', 100),
            data.get('streak', 0),
            data.get('lastActiveDate'),
            json.dumps(data.get('completedQuests', [])),
            json.dumps(data.get('earnedBadges', [])),
            json.dumps(data.get('achievements', [])),
            json.dumps(data.get('activeQuest')) if data.get('activeQuest') else None,
            user_id
        ))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Progress saved successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# User Routes

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/user/profile', methods=['GET'])
@token_required
def get_profile(user_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute(
            'SELECT id, username, email, created_at FROM users WHERE id = ?',
            (user_id,)
        )
        user = cursor.fetchone()
        conn.close()
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        return jsonify({
            'id': user['id'],
            'username': user['username'],
            'email': user['email'],
            'created_at': user['created_at']
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    init_db()
    print('Dude, you are getting a Dell! Python backend ready to shred!')
    port = int(os.environ.get('PORT', 3000))
    debug = os.environ.get('DEBUG', 'False').lower() == 'true'
    app.run(debug=debug, host='0.0.0.0', port=port)
