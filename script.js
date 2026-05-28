// Windsurf Quest - Gamified Learning App for Dell Product Managers with Surfer Vibes
// Dude, you're getting a Dell!

// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// Auth State
let currentUser = null;
let authToken = null;

// Game State
let gameState = {
    totalXP: 0,
    level: 1,
    currentXP: 0,
    xpToNextLevel: 100,
    streak: 0,
    lastActiveDate: null,
    completedQuests: [],
    earnedBadges: [],
    achievements: [],
    activeQuest: null
};

// Quest Data - Tailored for Dell Product Managers with Surfer Vibes
const quests = [
    // Basics Category - Paddle Out
    {
        id: 'basics-1',
        title: 'First Steps with Cascade',
        description: 'Dude, learn how to catch your first wave with Cascade for basic code assistance',
        category: 'basics',
        xp: 50,
        difficulty: 1,
        objectives: [
            'Ask Cascade to explain what Windsurf is, dude',
            'Request help with a simple coding task',
            'Use Cascade to refactor a small piece of code'
        ],
        instructions: 'Start by opening Windsurf and typing your first message to Cascade. Ask it to explain its capabilities, then try getting help with a simple task. This will build your foundation for more radical workflows, dude!',
        badge: 'cascade-starter'
    },
    {
        id: 'basics-2',
        title: 'Navigation Master',
        description: 'Master Windsurf\'s interface and navigation like a pro surfer',
        category: 'basics',
        xp: 75,
        difficulty: 2,
        objectives: [
            'Explore the file tree in Windsurf',
            'Use keyboard shortcuts for navigation',
            'Open and switch between multiple files'
        ],
        instructions: 'Familiarize yourself with Windsurf\'s layout, dude. Learn the keyboard shortcuts for common actions like opening files (Ctrl+P), switching tabs, and accessing the command palette. Efficient navigation saves hours of time for more shredding!',
        badge: 'navigator'
    },
    {
        id: 'basics-3',
        title: 'Context Awareness',
        description: 'Learn how Windsurf understands your project context, brah',
        category: 'basics',
        xp: 100,
        difficulty: 2,
        objectives: [
            'Ask Cascade about your current project structure',
            'Request code changes that consider existing files',
            'Use @-mentions to reference specific files'
        ],
        instructions: 'Windsurf excels at understanding context, dude. Practice asking questions about your project and referencing specific files using @-mentions. This helps Cascade provide more accurate and relevant assistance for gnarly coding sessions.',
        badge: 'context-expert'
    },
    // PRD Writing Category - PRD Swells
    {
        id: 'prd-1',
        title: 'PRD Structure Assistant',
        description: 'Use Windsurf to help structure your Product Requirements Document, dude',
        category: 'prd',
        xp: 150,
        difficulty: 3,
        prerequisites: ['basics-1'],
        objectives: [
            'Ask Cascade for a PRD template',
            'Customize the template for Dell products',
            'Generate section outlines for your specific feature'
        ],
        instructions: 'Start a new PRD by asking Cascade for a standard template. Customize it for Dell\'s needs and product categories, dude. Then, have Cascade help outline sections for your specific feature or product.',
        badge: 'prd-architect'
    },
    {
        id: 'prd-2',
        title: 'Requirements Refinement',
        description: 'Leverage AI to refine and improve your requirements, brah',
        category: 'prd',
        xp: 200,
        difficulty: 3,
        prerequisites: ['prd-1'],
        objectives: [
            'Paste rough requirements and ask for improvements',
            'Request clarity on ambiguous requirements',
            'Have Cascade identify missing requirements'
        ],
        instructions: 'Take your rough requirement drafts and ask Cascade to review them, dude. Request improvements in clarity, completeness, and alignment with Dell standards. Identify gaps in your requirements for totally solid PRDs.',
        badge: 'requirements-master'
    },
    {
        id: 'prd-3',
        title: 'Acceptance Criteria Crafter',
        description: 'Create acceptance criteria with AI assistance, dude',
        category: 'prd',
        xp: 250,
        difficulty: 4,
        prerequisites: ['prd-2'],
        objectives: [
            'Generate acceptance criteria for a feature',
            'Review and refine criteria for testability',
            'Ensure criteria align with user stories'
        ],
        instructions: 'For each requirement, work with Cascade to generate clear, testable acceptance criteria, dude. Ensure they map to user stories and can be validated by engineering teams. Totally rad handoff material!',
        badge: 'criteria-crafter'
    },
    // Prototyping Category - Prototype Tubes
    {
        id: 'prototype-1',
        title: 'Rapid UI Prototyping',
        description: 'Create quick UI prototypes using Windsurf, brah',
        category: 'prototype',
        xp: 150,
        difficulty: 3,
        prerequisites: ['basics-1'],
        objectives: [
            'Ask Cascade to create a basic HTML/CSS prototype',
            'Customize the prototype for Dell design system',
            'Iterate on the design with AI suggestions'
        ],
        instructions: 'Describe a UI component you need and have Cascade generate the HTML/CSS, dude. Apply Dell Design System principles and iterate based on AI suggestions for improvements. Catch that design wave!',
        badge: 'prototype-pioneer'
    },
    {
        id: 'prototype-2',
        title: 'Interactive Mockups',
        description: 'Build interactive mockups to demonstrate user flows, dude',
        category: 'prototype',
        xp: 200,
        difficulty: 4,
        prerequisites: ['prototype-1'],
        objectives: [
            'Create an interactive prototype with JavaScript',
            'Implement user flow navigation',
            'Add sample data for realistic demonstration'
        ],
        instructions: 'Extend your prototype with JavaScript interactivity, brah. Implement the key user flows you need to demonstrate. Add realistic sample data to make the prototype convincing for stakeholders.',
        badge: 'interaction-designer'
    },
    {
        id: 'prototype-3',
        title: 'Data-Driven Prototypes',
        description: 'Connect prototypes to mock data for realistic demos, dude',
        category: 'prototype',
        xp: 250,
        difficulty: 4,
        prerequisites: ['prototype-2'],
        objectives: [
            'Create mock data structures',
            'Connect prototype to data sources',
            'Implement data filtering and sorting'
        ],
        instructions: 'Make your prototype data-driven by creating realistic mock data structures, dude. Connect the UI to display this data and implement filtering/sorting to show different scenarios. Totally tubular!',
        badge: 'data-prototyper'
    },
    // Advanced Category - Big Wave Riding
    {
        id: 'advanced-1',
        title: 'Collaboration Workflow',
        description: 'Master the handoff process from PM to Engineering, brah',
        category: 'advanced',
        xp: 200,
        difficulty: 4,
        prerequisites: ['prd-3', 'prototype-3'],
        objectives: [
            'Document your Windsurf workflow for engineering',
            'Create clear handoff documentation',
            'Set up engineering-friendly project structure'
        ],
        instructions: 'Document how you used Windsurf to create your PRD and prototype, dude. Create clear handoff docs that explain the artifacts to engineering. Ensure the project structure is ready for dev handoff. Smooth sailing!',
        badge: 'collaboration-champion'
    },
    {
        id: 'advanced-2',
        title: 'Automated Documentation',
        description: 'Use Windsurf to automate documentation tasks, dude',
        category: 'advanced',
        xp: 250,
        difficulty: 4,
        prerequisites: ['advanced-1'],
        objectives: [
            'Generate API documentation from code',
            'Create user guides with AI assistance',
            'Automate changelog generation'
        ],
        instructions: 'Leverage Windsurf to generate documentation automatically, brah. Have it create API docs from code, user guides from features, and changelogs from commits. This saves hours of manual work for more shredding!',
        badge: 'doc-automation-expert'
    },
    {
        id: 'advanced-3',
        title: 'Windsurf Power User',
        description: 'Master advanced Windsurf features and workflows, dude',
        category: 'advanced',
        xp: 500,
        difficulty: 5,
        prerequisites: ['advanced-2'],
        objectives: [
            'Create custom Windsurf workflows',
            'Use advanced Cascade features',
            'Optimize your Windsurf productivity'
        ],
        instructions: 'Combine everything you\'ve learned to create custom workflows, dude. Explore advanced Cascade features like multi-file editing, project-wide refactoring, and custom prompts. Become a Windsurf power user and ride the biggest waves!',
        badge: 'windsurf-master'
    }
];

// Badge Data - Dell Themed with Surfer Vibes
const badges = [
    {
        id: 'cascade-starter',
        name: 'First Wave Rider',
        icon: '🏄',
        tier: 'Bronze',
        description: 'Caught your first Cascade wave, dude!'
    },
    {
        id: 'navigator',
        name: 'Wave Navigator',
        icon: '🧭',
        tier: 'Bronze',
        description: 'Mastered Windsurf navigation like a pro'
    },
    {
        id: 'context-expert',
        name: 'Context Shredder',
        icon: '🎯',
        tier: 'Bronze',
        description: 'Understands project context, brah'
    },
    {
        id: 'prd-architect',
        name: 'PRD Wave Architect',
        icon: '📋',
        tier: 'Silver',
        description: 'Created radical PRDs with AI assistance'
    },
    {
        id: 'requirements-master',
        name: 'Requirements Master',
        icon: '✅',
        tier: 'Silver',
        description: 'Refined requirements to perfection, dude'
    },
    {
        id: 'criteria-crafter',
        name: 'Criteria Shaper',
        icon: '🎲',
        tier: 'Silver',
        description: 'Crafted gnarly acceptance criteria'
    },
    {
        id: 'prototype-pioneer',
        name: 'Prototype Pioneer',
        icon: '🎨',
        tier: 'Silver',
        description: 'Caught first design wave with UI prototype'
    },
    {
        id: 'interaction-designer',
        name: 'Tube Rider',
        icon: '🖱️',
        tier: 'Gold',
        description: 'Rode the tube with interactive mockups'
    },
    {
        id: 'data-prototyper',
        name: 'Data Shredder',
        icon: '📊',
        tier: 'Gold',
        description: 'Created tubular data-driven prototypes'
    },
    {
        id: 'collaboration-champion',
        name: 'Team Wave Rider',
        icon: '🤝',
        tier: 'Gold',
        description: 'Mastered PM to Engineering handoff, dude'
    },
    {
        id: 'doc-automation-expert',
        name: 'Doc Wave Master',
        icon: '📝',
        tier: 'Gold',
        description: 'Automated documentation workflows, brah'
    },
    {
        id: 'windsurf-master',
        name: 'Big Wave Legend',
        icon: '👑',
        tier: 'Diamond',
        description: 'Ultimate Windsurf proficiency, dude!'
    },
    // Milestone Badges
    {
        id: 'first-quest',
        name: 'First Wave',
        icon: '🌊',
        tier: 'Bronze',
        description: 'Caught your first quest wave, dude!'
    },
    {
        id: 'level-5',
        name: 'Level 5 Shredder',
        icon: '🌟',
        tier: 'Silver',
        description: 'Reached level 5, totally gnarly!'
    },
    {
        id: 'level-10',
        name: 'Level 10 Legend',
        icon: '💫',
        tier: 'Gold',
        description: 'Reached level 10, big wave rider!'
    },
    {
        id: 'streak-7',
        name: 'Week Warrior',
        icon: '🔥',
        tier: 'Silver',
        description: '7-day wave streak, dude!'
    },
    {
        id: 'streak-30',
        name: 'Month Master',
        icon: '⚡',
        tier: 'Gold',
        description: '30-day wave streak, totally tubular!'
    },
    {
        id: 'all-basics',
        name: 'Paddle Out Master',
        icon: '🎓',
        tier: 'Silver',
        description: 'Completed all basic waves, brah'
    },
    {
        id: 'all-prd',
        name: 'PRD Swell Master',
        icon: '📚',
        tier: 'Gold',
        description: 'Completed all PRD waves, dude!'
    },
    {
        id: 'all-prototype',
        name: 'Tube Master',
        icon: '🛠️',
        tier: 'Gold',
        description: 'Completed all prototype waves, brah!'
    },
    {
        id: 'all-advanced',
        name: 'Big Wave Champion',
        icon: '🏆',
        tier: 'Diamond',
        description: 'Completed all advanced waves, legend!'
    }
];

// Fake Leaderboard Data - Dell Inspired Punny Names
const fakeLeaderboardData = [
    { rank: 1, name: 'Michael Dell-boy', xp: 15420, level: 42, avatar: '🏆' },
    { rank: 2, name: 'Dell-icious Dave', xp: 12850, level: 38, avatar: '🌊' },
    { rank: 3, name: 'Dell-ivery Dan', xp: 11200, level: 35, avatar: '🏄' },
    { rank: 4, name: 'Dell-lightful Deb', xp: 9850, level: 32, avatar: '🎯' },
    { rank: 5, name: 'Dell-signer Dave', xp: 8720, level: 29, avatar: '🎨' },
    { rank: 6, name: 'Dell-veloper Diana', xp: 7650, level: 27, avatar: '💻' },
    { rank: 7, name: 'Dell-ployer Doug', xp: 6480, level: 24, avatar: '🚀' },
    { rank: 8, name: 'Dell-ivery Derek', xp: 5320, level: 21, avatar: '📦' },
    { rank: 9, name: 'Dell-uxe Dana', xp: 4150, level: 18, avatar: '✨' },
    { rank: 10, name: 'Dell-ite Diane', xp: 2980, level: 15, avatar: '💎' }
];

// API Functions
async function register(username, email, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        const data = await response.json();
        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            return { success: true, data };
        } else {
            return { success: false, error: data.error };
        }
    } catch (error) {
        return { success: false, error: 'Network error' };
    }
}

async function login(username, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();
        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            return { success: true, data };
        } else {
            return { success: false, error: data.error };
        }
    } catch (error) {
        return { success: false, error: 'Network error' };
    }
}

async function loadProgress() {
    if (!authToken) return false;
    try {
        const response = await fetch(`${API_BASE_URL}/progress`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        const data = await response.json();
        if (response.ok) {
            gameState = {
                totalXP: data.totalXP,
                level: data.level,
                currentXP: data.currentXP,
                xpToNextLevel: data.xpToNextLevel,
                streak: data.streak,
                lastActiveDate: data.lastActiveDate,
                completedQuests: data.completedQuests,
                earnedBadges: data.earnedBadges,
                achievements: data.achievements,
                activeQuest: data.activeQuest
            };
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error loading progress:', error);
        return false;
    }
}

async function saveProgress() {
    if (!authToken) return false;
    try {
        const response = await fetch(`${API_BASE_URL}/progress`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(gameState)
        });
        return response.ok;
    } catch (error) {
        console.error('Error saving progress:', error);
        return false;
    }
}

function logout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    document.getElementById('userInfo').style.display = 'none';
    document.getElementById('authModal').classList.add('active');
    gameState = {
        totalXP: 0,
        level: 1,
        currentXP: 0,
        xpToNextLevel: 100,
        streak: 0,
        lastActiveDate: null,
        completedQuests: [],
        earnedBadges: [],
        achievements: [],
        activeQuest: null
    };
    updateUI();
    renderQuests('all');
    renderBadges();
    renderAchievements();
}

// Initialize App
async function init() {
    // Check for existing auth
    const savedToken = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('currentUser');
    
    if (savedToken && savedUser) {
        authToken = savedToken;
        currentUser = JSON.parse(savedUser);
        const progressLoaded = await loadProgress();
        if (progressLoaded) {
            document.getElementById('userInfo').style.display = 'flex';
            document.getElementById('usernameDisplay').textContent = currentUser.username;
        } else {
            logout();
        }
    } else {
        document.getElementById('authModal').classList.add('active');
    }
    
    updateUI();
    renderQuests('all');
    renderBadges();
    renderAchievements();
    renderLeaderboard();
    setupEventListeners();
    checkStreak();
}

// Local Storage Functions (fallback for unauthenticated users)
function saveGameState() {
    if (authToken) {
        saveProgress();
    } else {
        localStorage.setItem('windsurfQuestState', JSON.stringify(gameState));
    }
}

function loadGameState() {
    if (authToken) {
        return; // Progress is loaded via API
    }
    const saved = localStorage.getItem('windsurfQuestState');
    if (saved) {
        gameState = { ...gameState, ...JSON.parse(saved) };
    }
}

// UI Update Functions
function updateUI() {
    document.getElementById('streakCount').textContent = gameState.streak;
    document.getElementById('totalXP').textContent = gameState.totalXP;
    document.getElementById('levelDisplay').textContent = gameState.level;
    document.getElementById('currentXP').textContent = gameState.currentXP;
    document.getElementById('xpToNextLevel').textContent = gameState.xpToNextLevel;
    document.getElementById('nextLevel').textContent = gameState.level + 1;
    
    const progressPercent = (gameState.currentXP / gameState.xpToNextLevel) * 100;
    document.getElementById('xpProgressBar').style.width = `${progressPercent}%`;
}

// Quest Rendering
function renderQuests(category) {
    const questList = document.getElementById('questList');
    questList.innerHTML = '';
    
    const filteredQuests = category === 'all' 
        ? quests 
        : quests.filter(q => q.category === category);
    
    filteredQuests.forEach(quest => {
        const isCompleted = gameState.completedQuests.includes(quest.id);
        const isLocked = quest.prerequisites && 
            !quest.prerequisites.every(prereq => gameState.completedQuests.includes(prereq));
        
        const questItem = document.createElement('div');
        questItem.className = `quest-item ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`;
        
        questItem.innerHTML = `
            <div class="quest-header">
                <span class="quest-title">${quest.title}</span>
                <span class="quest-xp">+${quest.xp} XP</span>
            </div>
            <div class="quest-description">${quest.description}</div>
            <div class="quest-difficulty">
                ${renderDifficultyDots(quest.difficulty)}
            </div>
        `;
        
        if (!isLocked && !isCompleted) {
            questItem.addEventListener('click', () => selectQuest(quest.id));
        }
        
        questList.appendChild(questItem);
    });
}

function renderDifficultyDots(difficulty) {
    let dots = '';
    for (let i = 0; i < 5; i++) {
        dots += `<div class="difficulty-dot ${i < difficulty ? 'filled' : 'empty'}"></div>`;
    }
    return dots;
}

// Badge Rendering
function renderBadges() {
    const badgeGrid = document.getElementById('badgeGrid');
    badgeGrid.innerHTML = '';
    
    badges.forEach(badge => {
        const isEarned = gameState.earnedBadges.includes(badge.id);
        const badgeItem = document.createElement('div');
        badgeItem.className = `badge-item ${isEarned ? 'earned' : ''}`;
        
        badgeItem.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-tier">${badge.tier}</div>
        `;
        
        badgeGrid.appendChild(badgeItem);
    });
}

// Achievement Rendering
function renderAchievements() {
    const achievementLog = document.getElementById('achievementLog');
    achievementLog.innerHTML = '';
    
    gameState.achievements.slice(-10).reverse().forEach(achievement => {
        const achievementItem = document.createElement('div');
        achievementItem.className = 'achievement-item';
        
        achievementItem.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-text">
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-time">${achievement.time}</div>
            </div>
        `;
        
        achievementLog.appendChild(achievementItem);
    });
}

// Leaderboard Rendering
function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    leaderboardList.innerHTML = '';
    
    fakeLeaderboardData.forEach(player => {
        const leaderboardItem = document.createElement('div');
        leaderboardItem.className = 'leaderboard-item';
        
        // Check if this is the current user
        const isCurrentUser = currentUser && player.name === currentUser.username;
        if (isCurrentUser) {
            leaderboardItem.classList.add('current-user');
        }
        
        leaderboardItem.innerHTML = `
            <div class="leaderboard-rank">${player.rank}</div>
            <div class="leaderboard-avatar">${player.avatar}</div>
            <div class="leaderboard-info">
                <div class="leaderboard-name">${player.name}</div>
                <div class="leaderboard-xp"><span class="leaderboard-xp-value">${player.xp.toLocaleString()}</span> Shred Points</div>
            </div>
            <div class="leaderboard-level">Lvl ${player.level}</div>
        `;
        
        leaderboardList.appendChild(leaderboardItem);
    });
}

// Quest Selection
function selectQuest(questId) {
    const quest = quests.find(q => q.id === questId);
    if (!quest) return;
    
    gameState.activeQuest = quest;
    renderActiveQuest();
}

function renderActiveQuest() {
    const questCard = document.getElementById('activeQuestCard');
    const quest = gameState.activeQuest;
    
    if (!quest) {
        questCard.innerHTML = `
            <div class="quest-placeholder">
                <p>Select a quest from the Quest Board to begin your journey!</p>
            </div>
        `;
        return;
    }
    
    const objectivesHTML = quest.objectives.map((obj, index) => `
        <div class="quest-objective" data-index="${index}">
            <input type="checkbox" id="obj-${index}" onchange="updateObjectiveProgress()">
            <label for="obj-${index}">${obj}</label>
        </div>
    `).join('');
    
    questCard.innerHTML = `
        <div class="quest-details active">
            <h3>${quest.title}</h3>
            <p style="margin: 12px 0; color: var(--dell-gray);">${quest.description}</p>
            
            <div class="quest-instructions">
                <h4>📖 Instructions</h4>
                <p>${quest.instructions}</p>
            </div>
            
            <div class="quest-objectives">
                <h4>🎯 Objectives</h4>
                ${objectivesHTML}
            </div>
            
            <button class="complete-quest-btn" id="completeQuestBtn" onclick="completeQuest()" disabled>
                Complete Quest (+${quest.xp} XP)
            </button>
        </div>
    `;
}

function updateObjectiveProgress() {
    const checkboxes = document.querySelectorAll('.quest-objective input[type="checkbox"]');
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    document.getElementById('completeQuestBtn').disabled = !allChecked;
}

// Quest Completion
function completeQuest() {
    const quest = gameState.activeQuest;
    if (!quest) return;
    
    // Add XP
    addXP(quest.xp);
    
    // Mark quest as completed
    gameState.completedQuests.push(quest.id);
    
    // Award badge
    if (quest.badge && !gameState.earnedBadges.includes(quest.badge)) {
        gameState.earnedBadges.push(quest.badge);
    }
    
    // Add achievement
    addAchievement(`Crushed: ${quest.title}`, '🌊');
    
    // Check for milestone badges
    checkMilestoneBadges();
    
    // Show completion modal
    showCompletionModal(quest);
    
    // Save and update UI
    saveGameState();
    updateUI();
    renderQuests('all');
    renderBadges();
    renderAchievements();
    
    // Clear active quest
    gameState.activeQuest = null;
    renderActiveQuest();
}

function addXP(amount) {
    gameState.totalXP += amount;
    gameState.currentXP += amount;
    
    while (gameState.currentXP >= gameState.xpToNextLevel) {
        gameState.currentXP -= gameState.xpToNextLevel;
        gameState.level++;
        gameState.xpToNextLevel = Math.floor(gameState.xpToNextLevel * 1.5);
        addAchievement(`Leveled up to ${gameState.level}, dude!`, '�');
    }
    
    checkMilestoneBadges();
}

function addAchievement(title, icon) {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    gameState.achievements.push({
        title,
        icon,
        time: timeString
    });
}

function checkMilestoneBadges() {
    // First quest
    if (gameState.completedQuests.length === 1 && !gameState.earnedBadges.includes('first-quest')) {
        gameState.earnedBadges.push('first-quest');
        addAchievement('Earned: First Wave Badge, dude!', '🌊');
    }
    
    // Level badges
    if (gameState.level >= 5 && !gameState.earnedBadges.includes('level-5')) {
        gameState.earnedBadges.push('level-5');
        addAchievement('Earned: Level 5 Shredder Badge, brah!', '🌟');
    }
    if (gameState.level >= 10 && !gameState.earnedBadges.includes('level-10')) {
        gameState.earnedBadges.push('level-10');
        addAchievement('Earned: Level 10 Legend Badge, dude!', '💫');
    }
    
    // Streak badges
    if (gameState.streak >= 7 && !gameState.earnedBadges.includes('streak-7')) {
        gameState.earnedBadges.push('streak-7');
        addAchievement('Earned: Week Warrior Badge, gnarly!', '🔥');
    }
    if (gameState.streak >= 30 && !gameState.earnedBadges.includes('streak-30')) {
        gameState.earnedBadges.push('streak-30');
        addAchievement('Earned: Month Master Badge, totally tubular!', '⚡');
    }
    
    // Category completion badges
    const basicsComplete = quests.filter(q => q.category === 'basics').every(q => gameState.completedQuests.includes(q.id));
    if (basicsComplete && !gameState.earnedBadges.includes('all-basics')) {
        gameState.earnedBadges.push('all-basics');
        addAchievement('Earned: Paddle Out Master Badge, dude!', '🎓');
    }
    
    const prdComplete = quests.filter(q => q.category === 'prd').every(q => gameState.completedQuests.includes(q.id));
    if (prdComplete && !gameState.earnedBadges.includes('all-prd')) {
        gameState.earnedBadges.push('all-prd');
        addAchievement('Earned: PRD Swell Master Badge, brah!', '📚');
    }
    
    const prototypeComplete = quests.filter(q => q.category === 'prototype').every(q => gameState.completedQuests.includes(q.id));
    if (prototypeComplete && !gameState.earnedBadges.includes('all-prototype')) {
        gameState.earnedBadges.push('all-prototype');
        addAchievement('Earned: Tube Master Badge, dude!', '🛠️');
    }
    
    const advancedComplete = quests.filter(q => q.category === 'advanced').every(q => gameState.completedQuests.includes(q.id));
    if (advancedComplete && !gameState.earnedBadges.includes('all-advanced')) {
        gameState.earnedBadges.push('all-advanced');
        addAchievement('Earned: Big Wave Champion Badge, legend!', '🏆');
    }
}

// Streak Management
function checkStreak() {
    const today = new Date().toDateString();
    const lastActive = gameState.lastActiveDate;
    
    if (lastActive) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastActive === yesterday.toDateString()) {
            // Continued streak
            gameState.streak++;
        } else if (lastActive !== today) {
            // Streak broken
            gameState.streak = 1;
        }
    } else {
        gameState.streak = 1;
    }
    
    gameState.lastActiveDate = today;
    saveGameState();
    updateUI();
}

// Modal Functions
function showCompletionModal(quest) {
    const modal = document.getElementById('completionModal');
    const modalXP = document.getElementById('modalXP');
    const modalBadge = document.getElementById('modalBadge');
    const completionMessage = document.getElementById('completionMessage');
    
    modalXP.textContent = `+${quest.xp} Shred Points`;
    
    if (quest.badge) {
        const badge = badges.find(b => b.id === quest.badge);
        modalBadge.textContent = `Earned: ${badge.name}`;
        modalBadge.style.display = 'flex';
    } else {
        modalBadge.style.display = 'none';
    }
    
    completionMessage.textContent = `Totally gnarly, dude! You crushed "${quest.title}"! Keep riding those waves to become a Windsurf legend!`;
    
    modal.classList.add('active');
}

// Event Listeners
function setupEventListeners() {
    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            
            const isRegister = e.target.dataset.tab === 'register';
            document.getElementById('emailGroup').style.display = isRegister ? 'flex' : 'none';
            document.getElementById('authSubmitBtn').textContent = isRegister ? 'Register' : 'Login';
            document.getElementById('authModalTitle').textContent = isRegister ? '🏄 Join the Wave' : '🏄 Catch Your First Wave';
            document.getElementById('authError').textContent = '';
        });
    });
    
    // Auth form submission
    document.getElementById('authForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const isRegister = document.querySelector('.auth-tab.active').dataset.tab === 'register';
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const email = document.getElementById('email').value;
        const errorEl = document.getElementById('authError');
        
        console.log('Auth form submitted:', { isRegister, username });
        errorEl.textContent = '';
        
        // Validate email for registration
        if (isRegister && !email) {
            errorEl.textContent = 'Email is required for registration';
            return;
        }
        
        let result;
        if (isRegister) {
            result = await register(username, email, password);
        } else {
            result = await login(username, password);
        }
        
        console.log('Auth result:', result);
        
        if (result.success) {
            document.getElementById('authModal').classList.remove('active');
            document.getElementById('userInfo').style.display = 'flex';
            document.getElementById('usernameDisplay').textContent = currentUser.username;
            document.getElementById('authForm').reset();
            await loadProgress();
            updateUI();
            renderQuests('all');
            renderBadges();
            renderAchievements();
        } else {
            errorEl.textContent = result.error;
        }
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderQuests(e.target.dataset.category);
        });
    });
    
    // Modal close
    document.getElementById('modalContinueBtn').addEventListener('click', () => {
        document.getElementById('completionModal').classList.remove('active');
    });
    
    // Close modal on background click
    document.getElementById('completionModal').addEventListener('click', (e) => {
        if (e.target.id === 'completionModal') {
            document.getElementById('completionModal').classList.remove('active');
        }
    });
    
    // Close auth modal on background click
    document.getElementById('authModal').addEventListener('click', (e) => {
        if (e.target.id === 'authModal') {
            e.target.classList.remove('active');
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

console.log('Windsurf Quest loaded successfully, dude!');
console.log('Dude, you\'re getting a Dell! Ready to help Dell Product Managers master Windsurf and ride the waves!');
