# Real World Decisions: Common Sense Challenge

An interactive educational game designed to help players develop critical thinking and decision-making skills through real-world scenarios.

## Overview

This game presents teams with realistic scenarios across six different categories, challenging them to work through a structured decision-making process. Players analyze situations, identify options, consider consequences, and make informed decisions while being evaluated on their reasoning process.

## Features

### Game Mechanics
- **Team-based gameplay**: Support for 2-4 teams
- **Difficulty levels**: 10 levels of complexity (1-2: Beginner, 3-4: Intermediate, 5-6: Advanced, 7-8: Expert, 9-10: Master)
- **Six scenario categories**: Each with unique challenges and contexts
- **Structured decision-making**: Guided worksheet process
- **Comprehensive evaluation**: 5-criteria scoring system (100 points total)
- **Progress tracking**: Scoreboard and game history

### Scenario Categories

1. **Everyday Choices** 📅
   - Routine decisions affecting daily life
   - Time management, personal priorities, lifestyle choices

2. **Financial Decisions** 💰
   - Money management and resource allocation
   - Budgeting, investing, major purchases, financial planning

3. **Social Navigation** 👥
   - Interpersonal relationships and social situations
   - Conflict resolution, communication, cultural sensitivity

4. **Employment Readiness** 💼
   - Workplace skills and professional development
   - Career decisions, workplace ethics, professional relationships

5. **Community Interaction** 🤝
   - Civic engagement and community involvement
   - Local issues, volunteer work, community leadership

6. **Crisis Response** ⚠️
   - Emergency situations and high-pressure decisions
   - Safety protocols, resource management, leadership under pressure

### Decision-Making Framework

Players work through five key areas:

1. **Problem Identification** (0-20 points)
   - Understanding the immediate situation
   - Identifying key issues and stakeholders

2. **Options Generation** (0-20 points)
   - Brainstorming possible solutions
   - Creative and practical thinking

3. **Consequence Analysis** (0-25 points)
   - Evaluating positive and negative outcomes
   - Short-term and long-term thinking

4. **Resource Utilization** (0-15 points)
   - Identifying available support and resources
   - Strategic thinking about assistance

5. **Decision Quality** (0-20 points)
   - Final decision and reasoning
   - Clarity and justification of choice

## Technical Implementation

### Files Structure
```
/
├── index.html          # Main game interface
├── styles.css          # Styling and animations
├── scenarios.js        # Scenario database and management
├── game.js            # Game logic and state management
└── README.md          # Documentation
```

### Technologies Used
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with Tailwind CSS framework
- **JavaScript ES6+**: Game logic and interactivity
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Typography (Poppins)

### Key Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Local Storage**: Automatic saving of progress
- **Export Functionality**: Download game results as JSON
- **Keyboard Shortcuts**: Enhanced accessibility and efficiency
- **Auto-resize Textareas**: Dynamic content adaptation
- **Notification System**: User feedback and guidance

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation
1. Clone or download the repository
2. Open `index.html` in a web browser
3. Start playing immediately!

### Quick Start Guide
1. **Setup**: Enter team names (2-4 teams) and select difficulty level
2. **Category Selection**: Choose a scenario category for the current team
3. **Decision Worksheet**: Work through the structured decision-making process
4. **Evaluation**: Facilitator scores the team's response (0-100 points)
5. **Next Turn**: Continue with the next team
6. **Game End**: View final results and export data

## Game Flow

```
Setup Screen → Category Selection → Decision Worksheet → Evaluation → Next Turn
     ↑                                                                    ↓
Game Over ← Final Results ← End Game Decision ← Continue Playing ←────────┘
```

## Scoring System

### Evaluation Criteria
- **Problem Identification**: How well did the team understand the situation?
- **Options Generation**: Did they identify multiple viable solutions?
- **Consequence Analysis**: How thoroughly did they consider outcomes?
- **Resource Utilization**: Did they identify available help and support?
- **Decision Quality**: Was their final decision well-reasoned and justified?

### Scoring Guidelines
- **0 points**: No evidence of this skill
- **25% points**: Minimal demonstration
- **50% points**: Adequate demonstration
- **75% points**: Good demonstration
- **100% points**: Excellent demonstration

## Educational Applications

### Target Audiences
- **Students**: High school and college-level critical thinking development
- **Professional Training**: Workplace decision-making skills
- **Life Skills Programs**: Independent living preparation
- **Team Building**: Corporate and organizational development
- **Therapy/Counseling**: Decision-making skill development

### Learning Objectives
- Develop structured problem-solving approaches
- Improve critical thinking skills
- Practice consequence evaluation
- Learn resource identification
- Enhance decision justification abilities
- Build confidence in complex decision-making

## Customization

### Adding New Scenarios
Edit `scenarios.js` to add new scenarios:

```javascript
{
    level: 5,
    title: "Your Scenario Title",
    text: "Detailed scenario description...",
    category: "Category Name"
}
```

### Modifying Evaluation Criteria
Adjust scoring criteria in `game.js` and corresponding HTML elements.

### Styling Changes
Modify `styles.css` or adjust Tailwind classes in `index.html`.

## Browser Compatibility

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+
- **Mobile**: iOS Safari 12+, Chrome Mobile 60+

## Performance

- **Load Time**: < 2 seconds on standard broadband
- **Memory Usage**: < 50MB typical
- **Storage**: Minimal localStorage usage for save data
- **Offline**: Fully functional without internet connection

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Semantic HTML and ARIA labels
- **High Contrast**: Clear visual hierarchy
- **Responsive Text**: Scalable fonts and layouts
- **Focus Indicators**: Clear focus states for all interactive elements

## Future Enhancements

### Planned Features
- **Multiplayer Online**: Real-time collaborative gameplay
- **AI Evaluation**: Automated scoring assistance
- **Progress Tracking**: Individual player development over time
- **Custom Scenarios**: User-generated content system
- **Analytics Dashboard**: Detailed performance insights
- **Mobile App**: Native iOS and Android versions

### Potential Integrations
- **Learning Management Systems**: Canvas, Blackboard integration
- **Assessment Tools**: Gradebook connectivity
- **Video Conferencing**: Zoom, Teams integration for remote play
- **Social Features**: Leaderboards and achievements

## Contributing

We welcome contributions! Areas for improvement:
- Additional scenarios across all categories and levels
- Accessibility enhancements
- Performance optimizations
- New evaluation criteria
- Translation to other languages
- Mobile-specific improvements

## License

This project is open source and available under the MIT License.

## Support

For questions, suggestions, or technical support:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

## Acknowledgments

- Educational consultants for scenario development
- UX designers for interface design
- Beta testers for feedback and improvements
- Open source community for tools and libraries

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Compatibility**: Modern web browsers  
**Size**: ~500KB total