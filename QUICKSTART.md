# Quick Start Guide

## 🚀 Get Started in 2 Minutes

### Option 1: Direct Browser Access
1. Open `index.html` in any modern web browser
2. Enter team names and select difficulty level
3. Start playing immediately!

### Option 2: Local Server (Recommended)
```bash
# Using the deployment script
./deploy.sh local

# Or manually with Python
python3 -m http.server 8000
# Then open http://localhost:8000
```

## 🎮 How to Play

### 1. Game Setup
- Enter 2-4 team names
- Select difficulty level:
  - **Levels 1-2**: Simple everyday decisions
  - **Levels 3-4**: More complex situations
  - **Levels 5-6**: Multi-faceted decisions
  - **Levels 7-8**: Complex scenarios with multiple stakeholders
  - **Levels 9-10**: Highly complex systemic decisions
  - **All Levels**: Random mix of all difficulties

### 2. Gameplay Loop
1. **Category Selection**: Current team picks a scenario category
2. **Decision Worksheet**: Team works through 5 key questions:
   - What is the immediate situation?
   - What are the options?
   - What are the consequences?
   - What resources are available?
   - What is the final decision?
3. **Evaluation**: Facilitator scores the response (0-100 points)
4. **Next Turn**: Move to the next team

### 3. Scoring Criteria
- **Problem Identification** (20 points): Understanding the situation
- **Options Generation** (20 points): Identifying possible solutions
- **Consequence Analysis** (25 points): Evaluating outcomes
- **Resource Utilization** (15 points): Identifying available help
- **Decision Quality** (20 points): Final decision and reasoning

## 📚 Scenario Categories

| Category | Icon | Focus Area |
|----------|------|------------|
| **Everyday Choices** | 📅 | Daily life decisions and routines |
| **Financial Decisions** | 💰 | Money management and resources |
| **Social Navigation** | 👥 | Relationships and social situations |
| **Employment Readiness** | 💼 | Workplace skills and career decisions |
| **Community Interaction** | 🤝 | Civic engagement and community involvement |
| **Crisis Response** | ⚠️ | Emergency situations and high-pressure decisions |

## 🎯 Educational Goals

- **Critical Thinking**: Structured problem-solving approach
- **Decision Making**: Systematic evaluation of options
- **Consequence Analysis**: Understanding cause and effect
- **Resource Awareness**: Identifying available support
- **Communication**: Articulating reasoning and decisions

## 🔧 Troubleshooting

### Common Issues

**Game won't load:**
- Ensure all files are in the same directory
- Try using a local server instead of opening files directly
- Check browser console for JavaScript errors

**Scenarios not appearing:**
- Verify `scenarios.js` is loaded correctly
- Check that the selected difficulty level has available scenarios
- Try refreshing the page

**Scoring not working:**
- Make sure all evaluation criteria are selected before awarding points
- Check that team names were entered correctly during setup

### Browser Compatibility
- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## 🛠️ Advanced Usage

### Running Tests
```bash
./deploy.sh test
# Or open test.html in browser
```

### Creating Deployment Package
```bash
./deploy.sh package
```

### Validating Files
```bash
./deploy.sh validate
```

## 📱 Mobile Usage

The game is fully responsive and works on mobile devices:
- Touch-friendly interface
- Optimized layouts for small screens
- Swipe gestures supported
- Portrait and landscape orientations

## 🎓 Educational Settings

### Classroom Use
- **Group Size**: 2-4 teams of 3-5 students each
- **Time**: 45-90 minutes depending on scenarios
- **Materials**: Computer/tablet, projector (optional)
- **Facilitator**: Teacher or designated student

### Professional Training
- **Team Building**: Corporate workshops and retreats
- **Skills Development**: Decision-making and critical thinking
- **Assessment**: Evaluate problem-solving capabilities
- **Discussion**: Debrief scenarios and decisions

### Therapy/Counseling
- **Life Skills**: Independent living preparation
- **Decision Confidence**: Building self-efficacy
- **Problem Solving**: Structured approach to challenges
- **Group Therapy**: Collaborative decision-making

## 💡 Tips for Facilitators

### Before Starting
- Review scenarios in advance
- Prepare discussion questions
- Set clear expectations for participation
- Ensure technical setup works

### During Play
- Encourage thorough discussion
- Ask follow-up questions
- Relate scenarios to real experiences
- Keep teams engaged and focused

### Scoring Guidelines
- Be consistent across teams
- Provide specific feedback
- Explain scoring rationale
- Encourage improvement

### After the Game
- Discuss key insights
- Connect to real-world applications
- Identify areas for improvement
- Plan follow-up activities

## 🔄 Customization

### Adding Scenarios
Edit `scenarios.js` to add new scenarios:
```javascript
{
    level: 5,
    title: "Your Scenario Title",
    text: "Detailed scenario description...",
    category: "Category Name"
}
```

### Modifying Scoring
Adjust point values in `config.js`:
```javascript
scoring: {
    maxPoints: {
        identification: 20,
        options: 20,
        // ... etc
    }
}
```

### Styling Changes
- Edit `styles.css` for custom styling
- Modify Tailwind classes in `index.html`
- Add custom themes in configuration

## 📞 Support

- **Documentation**: See README.md for detailed information
- **Issues**: Report bugs or request features
- **Community**: Share scenarios and improvements
- **Updates**: Check for new versions and features

---

**Ready to play?** Open `index.html` and start your decision-making journey! 🎮