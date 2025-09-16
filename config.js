// Game Configuration
const GameConfig = {
    // Scoring system
    scoring: {
        maxPoints: {
            identification: 20,
            options: 20,
            consequences: 25,
            resources: 15,
            decision: 20
        },
        pointValues: {
            identification: [0, 5, 10, 15, 20],
            options: [0, 5, 10, 15, 20],
            consequences: [0, 6, 12, 18, 25],
            resources: [0, 4, 8, 11, 15],
            decision: [0, 5, 10, 15, 20]
        }
    },
    
    // Game settings
    game: {
        minTeams: 2,
        maxTeams: 4,
        autoSaveInterval: 30000, // 30 seconds
        notificationDuration: 3000, // 3 seconds
        maxScenarioReuse: false, // Whether to allow reusing scenarios
        shuffleCategories: false, // Whether to randomize category order
        timerEnabled: false, // Whether to enable turn timers
        turnTimeLimit: 600000 // 10 minutes per turn (if timer enabled)
    },
    
    // Difficulty levels
    levels: {
        'level1-2': {
            name: 'Levels 1-2 (Beginner)',
            description: 'Simple, everyday decisions with clear options',
            minLevel: 1,
            maxLevel: 2,
            color: '#10b981'
        },
        'level3-4': {
            name: 'Levels 3-4 (Intermediate)',
            description: 'More complex situations requiring deeper analysis',
            minLevel: 3,
            maxLevel: 4,
            color: '#3b82f6'
        },
        'level5-6': {
            name: 'Levels 5-6 (Advanced)',
            description: 'Multi-faceted decisions with significant consequences',
            minLevel: 5,
            maxLevel: 6,
            color: '#f59e0b'
        },
        'level7-8': {
            name: 'Levels 7-8 (Expert)',
            description: 'Complex scenarios affecting multiple stakeholders',
            minLevel: 7,
            maxLevel: 8,
            color: '#ef4444'
        },
        'level9-10': {
            name: 'Levels 9-10 (Master)',
            description: 'Highly complex, systemic decisions with far-reaching impact',
            minLevel: 9,
            maxLevel: 10,
            color: '#8b5cf6'
        },
        'level-all': {
            name: 'All Levels (Mixed)',
            description: 'Random selection from all difficulty levels',
            minLevel: 1,
            maxLevel: 10,
            color: '#6b7280'
        }
    },
    
    // Category settings
    categories: {
        'Everyday Choices': {
            icon: 'fas fa-calendar-day',
            color: '#3b82f6',
            description: 'Routine decisions that affect daily life'
        },
        'Financial Decisions': {
            icon: 'fas fa-dollar-sign',
            color: '#10b981',
            description: 'Managing money and resources'
        },
        'Social Navigation': {
            icon: 'fas fa-users',
            color: '#8b5cf6',
            description: 'Interacting with others and relationships'
        },
        'Employment Readiness': {
            icon: 'fas fa-briefcase',
            color: '#f59e0b',
            description: 'Workplace skills and responsibilities'
        },
        'Community Interaction': {
            icon: 'fas fa-handshake',
            color: '#ef4444',
            description: 'Engaging with community resources'
        },
        'Crisis Response': {
            icon: 'fas fa-exclamation-triangle',
            color: '#6366f1',
            description: 'Handling emergencies and difficult situations'
        }
    },
    
    // UI settings
    ui: {
        animations: {
            enabled: true,
            duration: 300,
            easing: 'ease-in-out'
        },
        themes: {
            default: {
                primary: '#2563eb',
                secondary: '#1e40af',
                accent: '#f59e0b',
                success: '#10b981',
                warning: '#f59e0b',
                danger: '#ef4444',
                dark: '#1e293b',
                light: '#f8fafc'
            }
        },
        responsive: {
            breakpoints: {
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px'
            }
        }
    },
    
    // Accessibility settings
    accessibility: {
        keyboardNavigation: true,
        screenReaderSupport: true,
        highContrast: false,
        reducedMotion: false,
        fontSize: 'normal' // 'small', 'normal', 'large'
    },
    
    // Export settings
    export: {
        formats: ['json', 'csv'],
        includeWorksheets: true,
        includeTimestamps: true,
        includeScenarioDetails: true
    },
    
    // Debug settings (for development)
    debug: {
        enabled: false,
        logLevel: 'info', // 'debug', 'info', 'warn', 'error'
        showPerformanceMetrics: false,
        enableTestData: false
    }
};

// Validation functions
const ConfigValidator = {
    validateTeamCount: function(count) {
        return count >= GameConfig.game.minTeams && count <= GameConfig.game.maxTeams;
    },
    
    validateLevel: function(levelId) {
        return GameConfig.levels.hasOwnProperty(levelId);
    },
    
    validateCategory: function(category) {
        return GameConfig.categories.hasOwnProperty(category);
    },
    
    validateScore: function(criteria, points) {
        const maxPoints = GameConfig.scoring.maxPoints[criteria];
        const validPoints = GameConfig.scoring.pointValues[criteria];
        return maxPoints && validPoints && validPoints.includes(points);
    }
};

// Configuration utilities
const ConfigUtils = {
    // Get level configuration by ID
    getLevel: function(levelId) {
        return GameConfig.levels[levelId] || null;
    },
    
    // Get category configuration by name
    getCategory: function(categoryName) {
        return GameConfig.categories[categoryName] || null;
    },
    
    // Get all available categories
    getAllCategories: function() {
        return Object.keys(GameConfig.categories);
    },
    
    // Get all available levels
    getAllLevels: function() {
        return Object.keys(GameConfig.levels);
    },
    
    // Calculate maximum possible score
    getMaxScore: function() {
        return Object.values(GameConfig.scoring.maxPoints).reduce((sum, points) => sum + points, 0);
    },
    
    // Get scoring rubric for a criteria
    getScoringRubric: function(criteria) {
        return {
            maxPoints: GameConfig.scoring.maxPoints[criteria],
            pointValues: GameConfig.scoring.pointValues[criteria]
        };
    },
    
    // Apply user preferences
    applyUserPreferences: function(preferences) {
        if (preferences.accessibility) {
            Object.assign(GameConfig.accessibility, preferences.accessibility);
        }
        if (preferences.ui) {
            Object.assign(GameConfig.ui, preferences.ui);
        }
        if (preferences.game) {
            Object.assign(GameConfig.game, preferences.game);
        }
    },
    
    // Export current configuration
    exportConfig: function() {
        return JSON.stringify(GameConfig, null, 2);
    },
    
    // Import configuration
    importConfig: function(configString) {
        try {
            const newConfig = JSON.parse(configString);
            // Validate and merge configuration
            // This would include validation logic
            Object.assign(GameConfig, newConfig);
            return true;
        } catch (error) {
            console.error('Invalid configuration:', error);
            return false;
        }
    }
};

// Make configuration available globally
if (typeof window !== 'undefined') {
    window.GameConfig = GameConfig;
    window.ConfigValidator = ConfigValidator;
    window.ConfigUtils = ConfigUtils;
}

// Export for Node.js environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GameConfig,
        ConfigValidator,
        ConfigUtils
    };
}