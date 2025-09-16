// Demo Data for Testing and Demonstrations
// This file contains sample game data for testing purposes

const DemoData = {
    // Sample teams for quick testing
    sampleTeams: [
        { name: "Team Alpha", score: 0, scenarios: [] },
        { name: "Team Beta", score: 0, scenarios: [] },
        { name: "Team Gamma", score: 0, scenarios: [] }
    ],

    // Sample completed game for demonstration
    completedGame: {
        teams: [
            {
                name: "The Thinkers",
                score: 285,
                scenarios: [
                    {
                        scenario: {
                            level: 3,
                            title: "Apartment Hunting",
                            text: "You found two apartments: One is $200 cheaper per month but has a 45-minute commute to work. The other is more expensive but only 10 minutes from work. Consider gas, time, and quality of life.",
                            category: "Everyday Choices"
                        },
                        worksheet: {
                            situation: "Need to choose between two apartments with different cost/commute trade-offs",
                            options: "1) Cheaper apartment with long commute 2) Expensive apartment close to work 3) Keep looking for other options",
                            consequences: "Cheaper: Save $200/month but lose 70 minutes daily, gas costs, wear on car. Expensive: Higher rent but save time, less stress, better work-life balance",
                            resources: "Online rent calculators, commute cost calculators, advice from friends who commute, trial runs of both commutes",
                            decision: "Choose the expensive apartment close to work. Time is valuable, and the reduced stress and better work-life balance justify the extra cost."
                        },
                        timestamp: "2024-01-15T10:30:00Z"
                    }
                ]
            },
            {
                name: "Decision Masters",
                score: 320,
                scenarios: [
                    {
                        scenario: {
                            level: 5,
                            title: "Work-Life Balance",
                            text: "Your boss offers you overtime work that would increase your monthly income by 40%, but it would mean working weekends and missing family events. You have student loans to pay off but also value family time.",
                            category: "Everyday Choices"
                        },
                        worksheet: {
                            situation: "Offered overtime that conflicts with family time but would significantly help with debt",
                            options: "1) Accept all overtime 2) Decline all overtime 3) Accept limited overtime 4) Negotiate flexible overtime schedule",
                            consequences: "Accept all: Pay off debt faster but strain relationships. Decline: Keep family time but debt remains. Limited: Compromise on both. Negotiate: Best of both if possible",
                            resources: "Financial advisor, family discussion, debt counselor, HR department, other employees who've faced similar decisions",
                            decision: "Negotiate a flexible overtime schedule - work some weekends but protect important family events. This balances financial needs with relationship priorities."
                        },
                        timestamp: "2024-01-15T10:45:00Z"
                    }
                ]
            }
        ],
        gameHistory: [
            {
                team: "The Thinkers",
                scenario: { title: "Apartment Hunting", category: "Everyday Choices", level: 3 },
                score: 85,
                timestamp: "2024-01-15T10:30:00Z"
            },
            {
                team: "Decision Masters",
                scenario: { title: "Work-Life Balance", category: "Everyday Choices", level: 5 },
                score: 92,
                timestamp: "2024-01-15T10:45:00Z"
            }
        ],
        selectedLevel: "Levels 3-4 (Intermediate)",
        timestamp: "2024-01-15T10:00:00Z"
    },

    // Sample worksheet responses for different quality levels
    worksheetExamples: {
        excellent: {
            situation: "Clearly identifies the core problem, key stakeholders, and immediate constraints. Shows understanding of context and urgency.",
            options: "Lists 4-5 realistic options including creative alternatives. Shows both conventional and innovative thinking.",
            consequences: "Thoroughly analyzes both positive and negative outcomes for each option. Considers short-term and long-term effects on all stakeholders.",
            resources: "Identifies multiple types of support including people, organizations, tools, and information sources. Shows awareness of available help.",
            decision: "Makes a clear, well-reasoned choice with detailed justification. Explains why this option is best given the circumstances and values."
        },
        good: {
            situation: "Identifies the main problem and some key factors. Shows good understanding of the situation.",
            options: "Lists 3-4 realistic options. Shows good thinking about alternatives.",
            consequences: "Analyzes major outcomes for most options. Considers effects on main stakeholders.",
            resources: "Identifies several relevant resources and support options.",
            decision: "Makes a reasonable choice with good justification. Explains the main reasons for the decision."
        },
        adequate: {
            situation: "Identifies the basic problem. Shows understanding of the main issue.",
            options: "Lists 2-3 options. Shows some thinking about alternatives.",
            consequences: "Identifies some outcomes. Shows awareness of consequences.",
            resources: "Identifies a few resources or support options.",
            decision: "Makes a decision with basic reasoning. Provides some justification."
        },
        minimal: {
            situation: "Identifies part of the problem. Shows limited understanding.",
            options: "Lists 1-2 basic options. Limited thinking about alternatives.",
            consequences: "Identifies few consequences. Limited analysis.",
            resources: "Identifies minimal resources.",
            decision: "Makes a decision with little reasoning. Minimal justification."
        },
        none: {
            situation: "No clear problem identification or understanding shown.",
            options: "No clear options identified.",
            consequences: "No meaningful consequence analysis.",
            resources: "No resources identified.",
            decision: "No clear decision or reasoning provided."
        }
    },

    // Sample scoring rubric examples
    scoringExamples: {
        identification: {
            20: "Demonstrates complete understanding of the situation, identifies all key stakeholders and constraints",
            15: "Shows good understanding of the main problem and most important factors",
            10: "Identifies the basic problem and some key factors",
            5: "Shows limited understanding of the situation",
            0: "No clear problem identification"
        },
        options: {
            20: "Generates 4+ creative and realistic options, shows innovative thinking",
            15: "Identifies 3-4 good options with some creativity",
            10: "Lists 2-3 basic but realistic options",
            5: "Identifies 1-2 limited options",
            0: "No clear options generated"
        },
        consequences: {
            25: "Thoroughly analyzes positive and negative outcomes for all options, considers multiple stakeholders and timeframes",
            18: "Good analysis of major consequences for most options",
            12: "Basic analysis of some consequences",
            6: "Limited consequence analysis",
            0: "No meaningful consequence analysis"
        },
        resources: {
            15: "Identifies diverse resources including people, organizations, tools, and information",
            11: "Identifies several relevant resources",
            8: "Identifies some basic resources",
            4: "Identifies minimal resources",
            0: "No resources identified"
        },
        decision: {
            20: "Makes excellent decision with thorough justification, clearly explains reasoning and values",
            15: "Makes good decision with solid reasoning",
            10: "Makes reasonable decision with basic justification",
            5: "Makes decision with minimal reasoning",
            0: "No clear decision or reasoning"
        }
    },

    // Quick setup configurations
    quickSetups: {
        classroom: {
            teams: ["Team 1", "Team 2", "Team 3", "Team 4"],
            level: "level3-4",
            description: "Standard classroom setup with 4 teams at intermediate level"
        },
        workshop: {
            teams: ["Alpha Team", "Beta Team"],
            level: "level5-6",
            description: "Professional workshop with 2 teams at advanced level"
        },
        training: {
            teams: ["Trainees", "Mentors"],
            level: "level1-2",
            description: "Training session with 2 teams at beginner level"
        },
        advanced: {
            teams: ["Experts", "Challengers"],
            level: "level7-8",
            description: "Advanced session with expert-level scenarios"
        }
    }
};

// Utility functions for demo data
const DemoUtils = {
    // Load sample teams into the game
    loadSampleTeams: function() {
        if (window.game) {
            window.game.teams = [...DemoData.sampleTeams];
            window.game.updateScoreboard();
            console.log('Sample teams loaded');
        }
    },

    // Apply quick setup configuration
    applyQuickSetup: function(setupName) {
        const setup = DemoData.quickSetups[setupName];
        if (!setup) {
            console.error('Setup not found:', setupName);
            return;
        }

        // Fill in team names
        setup.teams.forEach((teamName, index) => {
            const input = document.getElementById(`team${index + 1}`);
            if (input) input.value = teamName;
        });

        // Select level
        const levelBtn = document.getElementById(setup.level);
        if (levelBtn && window.game) {
            window.game.selectLevel(levelBtn);
        }

        console.log(`Applied ${setupName} setup:`, setup.description);
    },

    // Generate random sample data
    generateSampleGame: function() {
        const teams = DemoData.sampleTeams.map(team => ({
            ...team,
            score: Math.floor(Math.random() * 300) + 50,
            scenarios: []
        }));

        return {
            teams,
            gameHistory: [],
            selectedLevel: "Demo Level",
            timestamp: new Date().toISOString()
        };
    },

    // Export demo data
    exportDemoData: function() {
        const dataStr = JSON.stringify(DemoData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'decision-game-demo-data.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        console.log('Demo data exported');
    }
};

// Make demo data available globally
if (typeof window !== 'undefined') {
    window.DemoData = DemoData;
    window.DemoUtils = DemoUtils;
    
    // Add demo commands to debug object
    if (window.gameDebug) {
        window.gameDebug.loadSampleTeams = DemoUtils.loadSampleTeams;
        window.gameDebug.applyQuickSetup = DemoUtils.applyQuickSetup;
        window.gameDebug.generateSampleGame = DemoUtils.generateSampleGame;
        window.gameDebug.exportDemoData = DemoUtils.exportDemoData;
    }
}

// Export for Node.js environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        DemoData,
        DemoUtils
    };
}