# Software Engineering MCQ Practice App

## 📚 Overview
A complete web-based MCQ practice application with **113 Software Engineering questions** from NPTEL course material.

## ✨ Features
- ✅ Randomly selects 20 questions from 113 total questions
- ✅ Shows one question at a time
- ✅ Highlights correct answers in **GREEN**
- ✅ Highlights incorrect answers in **RED**
- ✅ Shows real-time score tracking
- ✅ Displays final results with performance message
- ✅ Beautiful gradient UI design
- ✅ Fully responsive (works on mobile, tablet, and desktop)

## 🚀 How to Use
1. **Open the app**: Double-click `index.html` to open it in your web browser
2. **Start Test**: Click the "Start Test" button
3. **Answer Questions**: 
   - Click on your chosen option (A, B, C, or D)
   - Click "Submit Answer" to check if you're correct
   - The correct answer will be highlighted in green
   - If you selected wrong answer, it will be shown in red
4. **Navigate**: Click "Next Question" to move to the next question
5. **View Results**: After 20 questions, see your final score and performance
6. **Retry**: Click "Take Another Test" to practice with a new random set of 20 questions

## 📊 Score Ranges
- **90%+**: Excellent! Outstanding performance! 🎉
- **75-89%**: Great job! Strong understanding! 👏
- **60-74%**: Good work! Keep practicing! 👍
- **50-59%**: Not bad! Review and try again! 📚
- **Below 50%**: Keep studying! Practice makes perfect! 💪

## 📁 Files
- `index.html` - Main HTML structure
- `style.css` - Styling and design
- `questions.js` - All 113 MCQ questions
- `app.js` - Quiz logic and functionality
- `README.md` - This file

## 🎯 Question Topics Covered
- Software Crisis & Fundamentals
- Software Process Models (Waterfall, Agile, Scrum)
- Requirements Engineering
- Software Design (Coupling, Cohesion, DFD)
- Object-Oriented Design (UML, Classes, Inheritance)
- Software Testing (Black-box, White-box, Coverage)
- And more...

## 💻 Technical Details
- Pure HTML, CSS, and JavaScript (no framework required)
- No installation needed
- Works offline
- Compatible with all modern browsers

## 🔧 Customization
To modify questions, edit the `questions.js` file. Each question follows this format:
```javascript
{
    question: "Your question text?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0  // Index: 0=A, 1=B, 2=C, 3=D
}
```

## 📝 Notes
- Questions are randomly selected each time you start a new test
- You can take unlimited practice tests
- Each test contains exactly 20 questions
- Answer feedback is shown immediately after submission

---

**Happy Learning! 🎓**
