/**
 * Quiz App - Complete Quiz Application
 * Features: 10 questions, 4 options each, score tracking, arrays & loops
 */

class QuizApp {
    constructor() {
        // ARRAY of quiz questions - at least 5 questions with 4 options each
        this.questions = [
            {
                id: 1,
                question: "What is the capital of France?",
                options: [
                    { text: "London", correct: false },
                    { text: "Paris", correct: true },
                    { text: "Berlin", correct: false },
                    { text: "Madrid", correct: false }
                ]
            },
            {
                id: 2,
                question: "Which planet is known as the Red Planet?",
                options: [
                    { text: "Venus", correct: false },
                    { text: "Jupiter", correct: false },
                    { text: "Mars", correct: true },
                    { text: "Saturn", correct: false }
                ]
            },
            {
                id: 3,
                question: "What is the largest ocean on Earth?",
                options: [
                    { text: "Atlantic Ocean", correct: false },
                    { text: "Indian Ocean", correct: false },
                    { text: "Arctic Ocean", correct: false },
                    { text: "Pacific Ocean", correct: true }
                ]
            },
            {
                id: 4,
                question: "Who was the first President of the United States?",
                options: [
                    { text: "Thomas Jefferson", correct: false },
                    { text: "George Washington", correct: true },
                    { text: "John Adams", correct: false },
                    { text: "Benjamin Franklin", correct: false }
                ]
            },
            {
                id: 5,
                question: "What is the smallest prime number?",
                options: [
                    { text: "0", correct: false },
                    { text: "1", correct: false },
                    { text: "2", correct: true },
                    { text: "3", correct: false }
                ]
            },
            {
                id: 6,
                question: "Which element has the chemical symbol 'Au'?",
                options: [
                    { text: "Silver", correct: false },
                    { text: "Gold", correct: true },
                    { text: "Aluminum", correct: false },
                    { text: "Argon", correct: false }
                ]
            },
            {
                id: 7,
                question: "How many continents are there?",
                options: [
                    { text: "5", correct: false },
                    { text: "6", correct: false },
                    { text: "7", correct: true },
                    { text: "8", correct: false }
                ]
            },
            {
                id: 8,
                question: "What year did the Titanic sink?",
                options: [
                    { text: "1912", correct: true },
                    { text: "1905", correct: false },
                    { text: "1920", correct: false },
                    { text: "1900", correct: false }
                ]
            },
            {
                id: 9,
                question: "Which programming language is known as the 'language of the web'?",
                options: [
                    { text: "Python", correct: false },
                    { text: "Java", correct: false },
                    { text: "JavaScript", correct: true },
                    { text: "C++", correct: false }
                ]
            },
            {
                id: 10,
                question: "What is the largest mammal in the world?",
                options: [
                    { text: "African Elephant", correct: false },
                    { text: "Giraffe", correct: false },
                    { text: "Blue Whale", correct: true },
                    { text: "Hippopotamus", correct: false }
                ]
            }
        ];

        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.quizStarted = false;
        this.pointsPerQuestion = 10;
        this.selectedAnswer = null;

        this.initializeAnswers();
    }

    /**
     * Initialize user answers array with empty values using LOOP
     */
    initializeAnswers() {
        this.userAnswers = [];
        // LOOP to initialize array for all questions
        for (let i = 0; i < this.questions.length; i++) {
            this.userAnswers.push(null);
        }
    }

    /**
     * Get current question
     * @returns {object} - Current question object
     */
    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    /**
     * Get current question number (1-indexed)
     * @returns {number} - Current question number
     */
    getCurrentQuestionNumber() {
        return this.currentQuestionIndex + 1;
    }

    /**
     * Get total number of questions
     * @returns {number} - Total questions
     */
    getTotalQuestions() {
        return this.questions.length;
    }

    /**
     * Select an answer for current question
     * @param {number} optionIndex - Index of selected option
     */
    selectAnswer(optionIndex) {
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        this.selectedAnswer = optionIndex;
    }

    /**
     * Check if answer is correct
     * @param {number} optionIndex - Index of option to check
     * @returns {boolean} - True if correct
     */
    isAnswerCorrect(optionIndex) {
        const question = this.getCurrentQuestion();
        return question.options[optionIndex].correct;
    }

    /**
     * Get correct option index for current question
     * @returns {number} - Index of correct option
     */
    getCorrectAnswerIndex() {
        const question = this.getCurrentQuestion();
        // LOOP to find correct answer
        for (let i = 0; i < question.options.length; i++) {
            if (question.options[i].correct) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Move to next question
     * @returns {boolean} - True if moved successfully
     */
    nextQuestion() {
        if (this.selectedAnswer !== null) {
            // Calculate score if answer is correct
            if (this.isAnswerCorrect(this.selectedAnswer)) {
                this.score += this.pointsPerQuestion;
            }

            if (this.currentQuestionIndex < this.questions.length - 1) {
                this.currentQuestionIndex++;
                this.selectedAnswer = this.userAnswers[this.currentQuestionIndex];
                return true;
            } else {
                return false; // Quiz ended
            }
        }
        return false;
    }

    /**
     * Move to previous question
     * @returns {boolean} - True if moved successfully
     */
    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.selectedAnswer = this.userAnswers[this.currentQuestionIndex];
            return true;
        }
        return false;
    }

    /**
     * Check if current question has been answered
     * @returns {boolean} - True if answered
     */
    isCurrentQuestionAnswered() {
        return this.userAnswers[this.currentQuestionIndex] !== null;
    }

    /**
     * Get progress percentage
     * @returns {number} - Progress percentage (0-100)
     */
    getProgress() {
        return ((this.currentQuestionIndex + 1) / this.getTotalQuestions()) * 100;
    }

    /**
     * Calculate final results using LOOPS and ARRAY methods
     * @returns {object} - Results object
     */
    calculateResults() {
        let correctCount = 0;
        let wrongCount = 0;
        const results = [];

        // LOOP through all answers to calculate results
        for (let i = 0; i < this.userAnswers.length; i++) {
            const userAnswerIndex = this.userAnswers[i];
            const question = this.questions[i];

            let correct = false;
            if (userAnswerIndex !== null) {
                correct = question.options[userAnswerIndex].correct;
            }

            if (correct) {
                correctCount++;
            } else {
                wrongCount++;
            }

            results.push({
                questionNumber: i + 1,
                question: question.question,
                userAnswer: userAnswerIndex !== null ? question.options[userAnswerIndex].text : "Not answered",
                correctAnswer: question.options[this.getCorrectAnswerIndex()].text,
                isCorrect: correct
            });
        }

        const accuracy = (correctCount / this.getTotalQuestions()) * 100;

        return {
            totalQuestions: this.getTotalQuestions(),
            correctAnswers: correctCount,
            wrongAnswers: wrongCount,
            accuracy: Math.round(accuracy),
            totalScore: this.score,
            maxScore: this.getTotalQuestions() * this.pointsPerQuestion,
            results: results
        };
    }

    /**
     * Get performance message based on score using CONDITIONAL LOGIC
     * @returns {string} - Performance message
     */
    getPerformanceMessage() {
        const accuracy = (this.score / (this.getTotalQuestions() * this.pointsPerQuestion)) * 100;

        if (accuracy === 100) {
            return "🎉 Perfect! Outstanding performance!";
        } else if (accuracy >= 80) {
            return "🌟 Excellent! Great job!";
        } else if (accuracy >= 60) {
            return "👍 Good! Well done!";
        } else if (accuracy >= 40) {
            return "📚 Average. Keep practicing!";
        } else {
            return "💪 Keep learning and try again!";
        }
    }

    /**
     * Get performance class for styling
     * @returns {string} - CSS class name
     */
    getPerformanceClass() {
        const accuracy = (this.score / (this.getTotalQuestions() * this.pointsPerQuestion)) * 100;

        if (accuracy === 100) {
            return "excellent";
        } else if (accuracy >= 80) {
            return "good";
        } else if (accuracy >= 60) {
            return "good";
        } else if (accuracy >= 40) {
            return "average";
        } else {
            return "poor";
        }
    }

    /**
     * Reset quiz
     */
    resetQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedAnswer = null;
        this.quizStarted = false;
        this.initializeAnswers();
    }

    /**
     * Get summary of quiz questions using LOOP
     * @returns {string} - Quiz summary
     */
    getSummary() {
        let summary = `Quiz Summary\n`;
        summary += `===============\n`;
        summary += `Total Questions: ${this.getTotalQuestions()}\n`;

        // LOOP to list all questions
        for (let i = 0; i < this.questions.length; i++) {
            summary += `Q${i + 1}: ${this.questions[i].question}\n`;
        }

        return summary;
    }
}

// ===== GLOBAL QUIZ INSTANCE =====
let quizApp = new QuizApp();

/**
 * START QUIZ
 */
function startQuiz() {
    quizApp.quizStarted = true;
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('quizContainer').classList.add('active');
    displayQuestion();
}

/**
 * DISPLAY CURRENT QUESTION using LOOP through options
 */
function displayQuestion() {
    const question = quizApp.getCurrentQuestion();
    const questionNum = quizApp.getCurrentQuestionNumber();
    const totalQuestions = quizApp.getTotalQuestions();
    const progress = quizApp.getProgress();

    // Update header
    document.getElementById('questionNumber').textContent = `Question ${questionNum} of ${totalQuestions}`;
    document.getElementById('question').textContent = question.question;
    document.getElementById('progressFill').style.width = progress + '%';

    // Display options using LOOP
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    for (let i = 0; i < question.options.length; i++) {
        const option = question.options[i];
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option.text;

        // Check if this option was previously selected
        if (quizApp.selectedAnswer === i) {
            optionDiv.classList.add('selected');
        }

        optionDiv.onclick = () => selectOption(i, optionDiv);
        optionsContainer.appendChild(optionDiv);
    }

    // Update button states
    updateButtons();
}

/**
 * SELECT OPTION
 */
function selectOption(index, element) {
    // Remove previous selection
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => opt.classList.remove('selected'));

    // Add selection to clicked option
    element.classList.add('selected');
    quizApp.selectAnswer(index);

    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

/**
 * NEXT QUESTION
 */
function nextQuestion() {
    const hasNext = quizApp.nextQuestion();

    if (hasNext) {
        displayQuestion();
    } else {
        // Quiz finished
        showResults();
    }
}

/**
 * PREVIOUS QUESTION
 */
function previousQuestion() {
    quizApp.previousQuestion();
    displayQuestion();
}

/**
 * UPDATE BUTTON STATES
 */
function updateButtons() {
    const questionNum = quizApp.getCurrentQuestionNumber();
    const totalQuestions = quizApp.getTotalQuestions();
    const isAnswered = quizApp.isCurrentQuestionAnswered();

    // Show/hide previous button
    if (questionNum === 1) {
        document.getElementById('prevBtn').style.display = 'none';
    } else {
        document.getElementById('prevBtn').style.display = 'block';
    }

    // Disable next button if not answered
    document.getElementById('nextBtn').disabled = !isAnswered;

    // Change next button text on last question
    if (questionNum === totalQuestions && isAnswered) {
        document.getElementById('nextBtn').textContent = 'Finish →';
    } else {
        document.getElementById('nextBtn').textContent = 'Next →';
    }
}


function showResults() {
    const results = quizApp.calculateResults();

   
    document.getElementById('quizContainer').classList.remove('active');
    document.getElementById('resultsScreen').classList.add('active');

   
    document.getElementById('scoreCircle').textContent = `${results.correctAnswers}/${results.totalQuestions}`;
    document.getElementById('totalQuestionsResult').textContent = results.totalQuestions;
    document.getElementById('correctAnswersResult').textContent = results.correctAnswers;
    document.getElementById('wrongAnswersResult').textContent = results.wrongAnswers;
    document.getElementById('accuracyResult').textContent = `${results.accuracy}%`;
    document.getElementById('totalScoreResult').textContent = `${results.totalScore}/${results.maxScore}`;

    const performanceMsg = document.getElementById('performanceMessage');
    performanceMsg.textContent = quizApp.getPerformanceMessage();
    performanceMsg.className = `performance-message ${quizApp.getPerformanceClass()}`;

    console.log('Quiz Results:', results);
}


function restartQuiz() {
    quizApp.resetQuiz();
    document.getElementById('resultsScreen').classList.remove('active');
    document.getElementById('startScreen').classList.remove('hidden');
}

if (typeof module !== 'undefined' && require.main === module) {
    console.log('=== Quiz App Demo ===\n');
    console.log(quizApp.getSummary());
    console.log('\nQuiz loaded with 10 questions, 4 options each');
    console.log('Open index.html in a browser to start the quiz!');
}
