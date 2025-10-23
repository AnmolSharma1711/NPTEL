// App State
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let answeredQuestions = 0;

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const progressInfo = document.getElementById('progress-info');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const finalScore = document.getElementById('final-score');
const performanceMessage = document.getElementById('performance-message');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', resetQuiz);

// Functions
function startQuiz() {
    // Select 20 random questions
    currentQuestions = getRandomQuestions(questionBank, 20);
    currentQuestionIndex = 0;
    score = 0;
    answeredQuestions = 0;
    
    // Show quiz screen
    welcomeScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    progressInfo.classList.remove('hidden');
    
    // Load first question
    loadQuestion();
}

function getRandomQuestions(bank, count) {
    const shuffled = [...bank].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, bank.length));
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    selectedAnswer = null;
    
    // Update question counter
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    scoreDisplay.textContent = `Score: ${score}/${answeredQuestions}`;
    
    // Display question
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    feedback.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    // Create option elements
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `
            <span class="option-label">${String.fromCharCode(65 + index)}.</span>
            <span class="option-text">${option}</span>
        `;
        optionDiv.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionDiv);
    });
}

function selectOption(index) {
    // Don't allow selection after submission
    const options = document.querySelectorAll('.option');
    if (options[index].classList.contains('disabled')) return;
    
    // Mark selected option and submit immediately
    selectedAnswer = index;
    submitAnswer();
}

function submitAnswer() {
    if (selectedAnswer === null) return;
    
    const question = currentQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    const isCorrect = selectedAnswer === question.correct;
    
    // Update score
    answeredQuestions++;
    if (isCorrect) {
        score++;
    }
    
    // Highlight correct and incorrect answers
    options.forEach((option, index) => {
        option.classList.add('disabled');
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Show feedback
    feedback.classList.remove('hidden');
    if (isCorrect) {
        feedback.className = 'correct';
        feedback.innerHTML = `
            <strong>✓ Correct!</strong> Well done!
        `;
    } else {
        feedback.className = 'incorrect';
        feedback.innerHTML = `
            <strong>✗ Incorrect!</strong> The correct answer is <strong>${String.fromCharCode(65 + question.correct)}</strong>.
        `;
    }
    
    // Update score display
    scoreDisplay.textContent = `Score: ${score}/${answeredQuestions}`;
    
    // Show next button
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    const percentage = (score / currentQuestions.length) * 100;
    
    finalScore.textContent = `${score} / ${currentQuestions.length}`;
    
    let message = '';
    if (percentage >= 90) {
        message = '🎉 Excellent! Outstanding performance!';
    } else if (percentage >= 75) {
        message = '👏 Great job! You have a strong understanding!';
    } else if (percentage >= 60) {
        message = '👍 Good work! Keep practicing to improve!';
    } else if (percentage >= 50) {
        message = '📚 Not bad! Review the topics and try again!';
    } else {
        message = '💪 Keep studying! Practice makes perfect!';
    }
    
    performanceMessage.innerHTML = `
        <p><strong>Your Score: ${percentage.toFixed(1)}%</strong></p>
        <p>${message}</p>
    `;
}

function resetQuiz() {
    resultScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
    progressInfo.classList.add('hidden');
    
    currentQuestions = [];
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    answeredQuestions = 0;
}
