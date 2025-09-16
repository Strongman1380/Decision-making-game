// Game State Management
class DecisionGame {
    constructor() {
        this.teams = [];
        this.currentTeamIndex = 0;
        this.selectedLevel = null;
        this.minLevel = 1;
        this.maxLevel = 10;
        this.currentScenario = null;
        this.gameHistory = [];
        this.usedScenarios = new Set();
        
        this.initializeEventListeners();
        this.updateScoreboard();
    }

    initializeEventListeners() {
        // Setup screen events
        document.getElementById('start-game').addEventListener('click', () => this.startGame());
        
        // Level selection events
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectLevel(e.target));
        });
        
        // Category selection events
        document.querySelectorAll('.card-category').forEach(card => {
            card.addEventListener('click', (e) => this.selectCategory(e.currentTarget));
        });
        
        // Worksheet events
        document.getElementById('save-worksheet').addEventListener('click', () => this.saveWorksheet());
        document.getElementById('submit-worksheet').addEventListener('click', () => this.submitWorksheet());
        document.getElementById('back-to-categories').addEventListener('click', () => this.backToCategories());
        
        // Evaluation events
        document.querySelectorAll('.evaluation-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.updateEvaluation(e.target));
        });
        
        document.getElementById('award-points').addEventListener('click', () => this.awardPoints());
        document.getElementById('next-turn').addEventListener('click', () => this.nextTurn());
        document.getElementById('end-game').addEventListener('click', () => this.endGame());
        
        // Game over events
        document.getElementById('new-game').addEventListener('click', () => this.newGame());
        document.getElementById('export-results').addEventListener('click', () => this.exportResults());
        
        // Auto-resize textareas
        document.querySelectorAll('.textarea-autoresize').forEach(textarea => {
            textarea.addEventListener('input', () => this.autoResizeTextarea(textarea));
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    selectLevel(button) {
        // Remove previous selection
        document.querySelectorAll('.level-btn').forEach(btn => btn.classList.remove('selected'));
        
        // Add selection to clicked button
        button.classList.add('selected');
        
        // Set level range based on selection
        const levelId = button.id;
        switch(levelId) {
            case 'level1-2':
                this.minLevel = 1;
                this.maxLevel = 2;
                this.selectedLevel = 'Levels 1-2 (Beginner)';
                break;
            case 'level3-4':
                this.minLevel = 3;
                this.maxLevel = 4;
                this.selectedLevel = 'Levels 3-4 (Intermediate)';
                break;
            case 'level5-6':
                this.minLevel = 5;
                this.maxLevel = 6;
                this.selectedLevel = 'Levels 5-6 (Advanced)';
                break;
            case 'level7-8':
                this.minLevel = 7;
                this.maxLevel = 8;
                this.selectedLevel = 'Levels 7-8 (Expert)';
                break;
            case 'level9-10':
                this.minLevel = 9;
                this.maxLevel = 10;
                this.selectedLevel = 'Levels 9-10 (Master)';
                break;
            case 'level-all':
                this.minLevel = 1;
                this.maxLevel = 10;
                this.selectedLevel = 'All Levels (Mixed)';
                break;
        }
        
        document.getElementById('selected-level').textContent = this.selectedLevel;
    }

    startGame() {
        // Validate team names
        const team1 = document.getElementById('team1').value.trim();
        const team2 = document.getElementById('team2').value.trim();
        
        if (!team1 || !team2) {
            this.showNotification('Please enter names for at least two teams', 'error');
            return;
        }
        
        if (!this.selectedLevel) {
            this.showNotification('Please select a difficulty level', 'error');
            return;
        }
        
        // Initialize teams
        this.teams = [
            { name: team1, score: 0, scenarios: [] },
            { name: team2, score: 0, scenarios: [] }
        ];
        
        // Add optional teams
        const team3 = document.getElementById('team3').value.trim();
        const team4 = document.getElementById('team4').value.trim();
        
        if (team3) {
            this.teams.push({ name: team3, score: 0, scenarios: [] });
        }
        if (team4) {
            this.teams.push({ name: team4, score: 0, scenarios: [] });
        }
        
        // Reset game state
        this.currentTeamIndex = 0;
        this.gameHistory = [];
        this.usedScenarios = new Set();
        
        // Show category selection
        this.showScreen('card-selection');
        this.updateCurrentTeamDisplay();
        this.updateScoreboard();
        
        this.showNotification('Game started! Good luck!', 'success');
    }

    selectCategory(categoryCard) {
        const category = categoryCard.dataset.category;
        
        // Get random scenario from selected category
        const scenario = ScenarioManager.getRandomScenario(category, this.minLevel, this.maxLevel);
        
        if (!scenario) {
            this.showNotification('No scenarios available for this category and level', 'error');
            return;
        }
        
        // Check if scenario was already used
        const scenarioKey = `${category}-${scenario.title}`;
        if (this.usedScenarios.has(scenarioKey)) {
            // Try to get another scenario
            const availableScenarios = scenarios[category].filter(s => 
                s.level >= this.minLevel && 
                s.level <= this.maxLevel && 
                !this.usedScenarios.has(`${category}-${s.title}`)
            );
            
            if (availableScenarios.length === 0) {
                this.showNotification('All scenarios in this category have been used', 'warning');
                return;
            }
            
            const randomIndex = Math.floor(Math.random() * availableScenarios.length);
            this.currentScenario = availableScenarios[randomIndex];
        } else {
            this.currentScenario = scenario;
        }
        
        // Mark scenario as used
        this.usedScenarios.add(`${category}-${this.currentScenario.title}`);
        
        // Display scenario
        this.displayScenario();
        this.showScreen('decision-worksheet');
    }

    displayScenario() {
        if (!this.currentScenario) return;
        
        document.getElementById('scenario-title').textContent = this.currentScenario.title;
        document.getElementById('scenario-category').textContent = this.currentScenario.category;
        document.getElementById('scenario-text').textContent = this.currentScenario.text;
        document.getElementById('scenario-level').textContent = `Level: ${this.currentScenario.level}`;
        
        // Clear previous worksheet entries
        this.clearWorksheet();
    }

    clearWorksheet() {
        document.getElementById('situation-input').value = '';
        document.getElementById('options-input').value = '';
        document.getElementById('consequences-input').value = '';
        document.getElementById('resources-input').value = '';
        document.getElementById('decision-input').value = '';
        
        // Reset textarea heights
        document.querySelectorAll('.textarea-autoresize').forEach(textarea => {
            textarea.style.height = '100px';
        });
    }

    saveWorksheet() {
        const worksheetData = this.getWorksheetData();
        
        // Save to localStorage for persistence
        const saveKey = `worksheet-${this.teams[this.currentTeamIndex].name}-${Date.now()}`;
        localStorage.setItem(saveKey, JSON.stringify({
            scenario: this.currentScenario,
            worksheet: worksheetData,
            team: this.teams[this.currentTeamIndex].name,
            timestamp: new Date().toISOString()
        }));
        
        this.showNotification('Worksheet saved successfully', 'success');
    }

    submitWorksheet() {
        const worksheetData = this.getWorksheetData();
        
        // Validate that all fields are filled
        if (!worksheetData.situation || !worksheetData.options || !worksheetData.consequences || 
            !worksheetData.resources || !worksheetData.decision) {
            this.showNotification('Please complete all sections before submitting', 'error');
            return;
        }
        
        // Store current team's response
        this.teams[this.currentTeamIndex].scenarios.push({
            scenario: this.currentScenario,
            worksheet: worksheetData,
            timestamp: new Date().toISOString()
        });
        
        // Show evaluation screen
        this.displayEvaluation();
        this.showScreen('evaluation-screen');
    }

    getWorksheetData() {
        return {
            situation: document.getElementById('situation-input').value.trim(),
            options: document.getElementById('options-input').value.trim(),
            consequences: document.getElementById('consequences-input').value.trim(),
            resources: document.getElementById('resources-input').value.trim(),
            decision: document.getElementById('decision-input').value.trim()
        };
    }

    displayEvaluation() {
        const currentTeam = this.teams[this.currentTeamIndex];
        const lastScenario = currentTeam.scenarios[currentTeam.scenarios.length - 1];
        
        // Display response summary
        const summaryDiv = document.getElementById('response-summary');
        summaryDiv.innerHTML = `
            <div class="space-y-3">
                <div>
                    <h4 class="font-semibold text-blue-200">Team: ${currentTeam.name}</h4>
                    <h5 class="font-semibold text-accent">${lastScenario.scenario.title}</h5>
                </div>
                <div>
                    <strong>Situation Analysis:</strong>
                    <p class="text-sm mt-1">${lastScenario.worksheet.situation}</p>
                </div>
                <div>
                    <strong>Options Identified:</strong>
                    <p class="text-sm mt-1">${lastScenario.worksheet.options}</p>
                </div>
                <div>
                    <strong>Consequences Considered:</strong>
                    <p class="text-sm mt-1">${lastScenario.worksheet.consequences}</p>
                </div>
                <div>
                    <strong>Resources Identified:</strong>
                    <p class="text-sm mt-1">${lastScenario.worksheet.resources}</p>
                </div>
                <div>
                    <strong>Final Decision:</strong>
                    <p class="text-sm mt-1">${lastScenario.worksheet.decision}</p>
                </div>
            </div>
        `;
        
        // Reset evaluation scores
        this.resetEvaluationScores();
    }

    resetEvaluationScores() {
        document.querySelectorAll('.evaluation-btn').forEach(btn => btn.classList.remove('selected'));
        document.getElementById('identification-score').textContent = '0 points';
        document.getElementById('options-score').textContent = '0 points';
        document.getElementById('consequences-score').textContent = '0 points';
        document.getElementById('resources-score').textContent = '0 points';
        document.getElementById('decision-score').textContent = '0 points';
        document.getElementById('total-score').textContent = '0';
    }

    updateEvaluation(button) {
        const criteria = button.dataset.criteria;
        const points = parseInt(button.dataset.points);
        
        // Remove selection from other buttons in this criteria
        document.querySelectorAll(`[data-criteria="${criteria}"]`).forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Select this button
        button.classList.add('selected');
        
        // Update score display
        document.getElementById(`${criteria}-score`).textContent = `${points} points`;
        
        // Calculate total score
        this.calculateTotalScore();
    }

    calculateTotalScore() {
        let total = 0;
        
        ['identification', 'options', 'consequences', 'resources', 'decision'].forEach(criteria => {
            const selectedBtn = document.querySelector(`[data-criteria="${criteria}"].selected`);
            if (selectedBtn) {
                total += parseInt(selectedBtn.dataset.points);
            }
        });
        
        document.getElementById('total-score').textContent = total.toString();
        return total;
    }

    awardPoints() {
        const totalScore = this.calculateTotalScore();
        
        if (totalScore === 0) {
            this.showNotification('Please evaluate all criteria before awarding points', 'error');
            return;
        }
        
        // Add points to current team
        this.teams[this.currentTeamIndex].score += totalScore;
        
        // Record in game history
        this.gameHistory.push({
            team: this.teams[this.currentTeamIndex].name,
            scenario: this.currentScenario,
            score: totalScore,
            timestamp: new Date().toISOString()
        });
        
        this.updateScoreboard();
        this.showNotification(`${totalScore} points awarded to ${this.teams[this.currentTeamIndex].name}!`, 'success');
    }

    nextTurn() {
        // Move to next team
        this.currentTeamIndex = (this.currentTeamIndex + 1) % this.teams.length;
        
        // Update display and show category selection
        this.updateCurrentTeamDisplay();
        this.showScreen('card-selection');
        
        this.showNotification(`${this.teams[this.currentTeamIndex].name}'s turn!`, 'info');
    }

    backToCategories() {
        this.showScreen('card-selection');
    }

    endGame() {
        this.displayFinalResults();
        this.showScreen('game-over');
    }

    displayFinalResults() {
        // Sort teams by score
        const sortedTeams = [...this.teams].sort((a, b) => b.score - a.score);
        
        let resultsHTML = '<div class="space-y-4">';
        
        sortedTeams.forEach((team, index) => {
            const place = index + 1;
            let placeText = '';
            let placeColor = '';
            
            switch(place) {
                case 1:
                    placeText = '🏆 1st Place';
                    placeColor = 'text-yellow-400';
                    break;
                case 2:
                    placeText = '🥈 2nd Place';
                    placeColor = 'text-gray-300';
                    break;
                case 3:
                    placeText = '🥉 3rd Place';
                    placeColor = 'text-yellow-600';
                    break;
                default:
                    placeText = `${place}th Place`;
                    placeColor = 'text-blue-300';
            }
            
            resultsHTML += `
                <div class="bg-gray-800 bg-opacity-50 rounded-lg p-4">
                    <div class="flex justify-between items-center">
                        <div>
                            <h3 class="text-xl font-bold ${placeColor}">${placeText}</h3>
                            <p class="text-lg">${team.name}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-2xl font-bold text-accent">${team.score} points</p>
                            <p class="text-sm text-blue-200">${team.scenarios.length} scenarios completed</p>
                        </div>
                    </div>
                </div>
            `;
        });
        
        resultsHTML += '</div>';
        
        // Add game statistics
        resultsHTML += `
            <div class="mt-8 bg-blue-900 bg-opacity-50 rounded-lg p-4">
                <h3 class="text-xl font-bold mb-4 text-white">Game Statistics</h3>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div>Total Scenarios: ${this.gameHistory.length}</div>
                    <div>Difficulty Level: ${this.selectedLevel}</div>
                    <div>Average Score: ${Math.round(this.gameHistory.reduce((sum, entry) => sum + entry.score, 0) / this.gameHistory.length) || 0}</div>
                    <div>Game Duration: ${this.getGameDuration()}</div>
                </div>
            </div>
        `;
        
        document.getElementById('final-results').innerHTML = resultsHTML;
    }

    getGameDuration() {
        if (this.gameHistory.length === 0) return 'N/A';
        
        const startTime = new Date(this.gameHistory[0].timestamp);
        const endTime = new Date(this.gameHistory[this.gameHistory.length - 1].timestamp);
        const duration = Math.round((endTime - startTime) / (1000 * 60)); // minutes
        
        return `${duration} minutes`;
    }

    newGame() {
        // Reset all game state
        this.teams = [];
        this.currentTeamIndex = 0;
        this.selectedLevel = null;
        this.minLevel = 1;
        this.maxLevel = 10;
        this.currentScenario = null;
        this.gameHistory = [];
        this.usedScenarios = new Set();
        
        // Clear form inputs
        document.getElementById('team1').value = '';
        document.getElementById('team2').value = '';
        document.getElementById('team3').value = '';
        document.getElementById('team4').value = '';
        
        // Reset level selection
        document.querySelectorAll('.level-btn').forEach(btn => btn.classList.remove('selected'));
        document.getElementById('selected-level').textContent = 'No level selected';
        
        // Show setup screen
        this.showScreen('setup-screen');
        this.updateScoreboard();
        
        this.showNotification('Ready for a new game!', 'info');
    }

    exportResults() {
        const gameData = {
            teams: this.teams,
            gameHistory: this.gameHistory,
            selectedLevel: this.selectedLevel,
            timestamp: new Date().toISOString(),
            statistics: {
                totalScenarios: this.gameHistory.length,
                averageScore: Math.round(this.gameHistory.reduce((sum, entry) => sum + entry.score, 0) / this.gameHistory.length) || 0,
                gameDuration: this.getGameDuration()
            }
        };
        
        // Create downloadable file
        const dataStr = JSON.stringify(gameData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `decision-game-results-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        
        this.showNotification('Results exported successfully!', 'success');
    }

    updateScoreboard() {
        const scoreboardDiv = document.getElementById('scoreboard-teams');
        
        if (this.teams.length === 0) {
            scoreboardDiv.innerHTML = '<p class="text-blue-200">No teams yet</p>';
            return;
        }
        
        let scoreboardHTML = '';
        
        this.teams.forEach((team, index) => {
            const isCurrentTeam = index === this.currentTeamIndex;
            const currentClass = isCurrentTeam ? 'ring-2 ring-accent' : '';
            
            scoreboardHTML += `
                <div class="scoreboard-team bg-blue-800 bg-opacity-70 rounded-lg p-3 ${currentClass}">
                    <div class="text-center">
                        <h4 class="font-bold text-white">${team.name}</h4>
                        <p class="text-2xl font-bold text-accent">${team.score}</p>
                        <p class="text-xs text-blue-200">${team.scenarios.length} scenarios</p>
                        ${isCurrentTeam ? '<p class="text-xs text-accent">Current Turn</p>' : ''}
                    </div>
                </div>
            `;
        });
        
        scoreboardDiv.innerHTML = scoreboardHTML;
    }

    updateCurrentTeamDisplay() {
        if (this.teams.length > 0) {
            document.getElementById('current-team-display').textContent = this.teams[this.currentTeamIndex].name;
        }
    }

    showScreen(screenId) {
        // Hide all screens
        const screens = ['setup-screen', 'card-selection', 'decision-worksheet', 'evaluation-screen', 'game-over'];
        screens.forEach(screen => {
            document.getElementById(screen).classList.add('hidden');
        });
        
        // Show selected screen
        document.getElementById(screenId).classList.remove('hidden');
        
        // Add fade-in animation
        document.getElementById(screenId).classList.add('fade-in');
    }

    autoResizeTextarea(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = Math.max(100, textarea.scrollHeight) + 'px';
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(notification => {
            notification.remove();
        });
        
        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    handleKeyboardShortcuts(e) {
        // Only handle shortcuts when not typing in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch(e.key) {
            case 'n':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    this.newGame();
                }
                break;
            case 's':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    if (!document.getElementById('decision-worksheet').classList.contains('hidden')) {
                        this.saveWorksheet();
                    }
                }
                break;
            case 'Escape':
                if (!document.getElementById('card-selection').classList.contains('hidden')) {
                    // Already on category selection, do nothing
                } else if (!document.getElementById('decision-worksheet').classList.contains('hidden')) {
                    this.backToCategories();
                }
                break;
        }
    }
}

// Utility functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.game = new DecisionGame();
    
    // Add some helpful console commands for debugging
    if (typeof window !== 'undefined') {
        window.gameDebug = {
            showAllScenarios: () => console.table(scenarios),
            getCurrentGameState: () => console.log(window.game),
            skipToEvaluation: () => {
                window.game.currentScenario = ScenarioManager.getRandomScenario('Everyday Choices', 1, 2);
                window.game.displayScenario();
                window.game.showScreen('evaluation-screen');
            },
            addTestTeams: () => {
                document.getElementById('team1').value = 'Team Alpha';
                document.getElementById('team2').value = 'Team Beta';
                document.getElementById('team3').value = 'Team Gamma';
            }
        };
        
        console.log('Decision Game loaded! Use window.gameDebug for debugging commands.');
    }
});