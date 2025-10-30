// Quiz Application JavaScript
class QuizApp {
    constructor() {
        this.questions = [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which ocean is the largest?",
                options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                correct: 3
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"],
                correct: 1
            },
            {
                question: "Which programming language is known as the 'mother of all languages'?",
                options: ["C", "Java", "Python", "Assembly"],
                correct: 0
            },
            {
                question: "What is the fastest land animal?",
                options: ["Lion", "Cheetah", "Leopard", "Tiger"],
                correct: 1
            },
            {
                question: "Which year did World War II end?",
                options: ["1944", "1945", "1946", "1947"],
                correct: 1
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.quizCompleted = false;

        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        // Screen elements
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultsScreen = document.getElementById('resultsScreen');

        // Header elements
        this.scoreDisplay = document.getElementById('score');

        // Welcome screen elements
        this.startBtn = document.getElementById('startBtn');

        // Quiz screen elements
        this.progressFill = document.getElementById('progressFill');
        this.currentQuestionSpan = document.getElementById('currentQuestion');
        this.totalQuestionsSpan = document.getElementById('totalQuestions');
        this.questionText = document.getElementById('questionText');
        this.optionsContainer = document.getElementById('optionsContainer');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.submitBtn = document.getElementById('submitBtn');

        // Results screen elements
        this.trophyIcon = document.getElementById('trophyIcon');
        this.resultsTitle = document.getElementById('resultsTitle');
        this.finalScore = document.getElementById('finalScore');
        this.scorePercentage = document.getElementById('scorePercentage');
        this.performanceMessage = document.getElementById('performanceMessage');
        this.correctAnswers = document.getElementById('correctAnswers');
        this.incorrectAnswers = document.getElementById('incorrectAnswers');
        this.retakeBtn = document.getElementById('retakeBtn');
        this.homeBtn = document.getElementById('homeBtn');
    }

    attachEventListeners() {
        // Start quiz
        this.startBtn.addEventListener('click', () => this.startQuiz());

        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.submitBtn.addEventListener('click', () => this.submitQuiz());

        // Results screen buttons
        this.retakeBtn.addEventListener('click', () => this.retakeQuiz());
        this.homeBtn.addEventListener('click', () => this.goHome());
    }

    startQuiz() {
        this.resetQuiz();
        this.showScreen('quiz');
        this.displayQuestion();
        this.updateProgress();
    }

    resetQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.userAnswers = [];
        this.quizCompleted = false;
        this.updateScoreDisplay();
    }

    showScreen(screen) {
        // Hide all screens
        this.welcomeScreen.style.display = 'none';
        this.quizScreen.style.display = 'none';
        this.resultsScreen.style.display = 'none';

        // Show/hide score display based on screen
        switch(screen) {
            case 'welcome':
                this.welcomeScreen.style.display = 'block';
                this.scoreDisplay.style.display = 'none';
                break;
            case 'quiz':
                this.quizScreen.style.display = 'block';
                this.scoreDisplay.style.display = 'none';
                break;
            case 'results':
                this.resultsScreen.style.display = 'block';
                this.scoreDisplay.style.display = 'flex';
                break;
        }
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        
        // Update question text
        this.questionText.textContent = question.question;
        
        // Update question counter
        this.currentQuestionSpan.textContent = this.currentQuestion + 1;
        this.totalQuestionsSpan.textContent = this.questions.length;

        // Clear and populate options
        this.optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = this.createOptionElement(option, index);
            this.optionsContainer.appendChild(optionElement);
        });

        // Update navigation buttons
        this.updateNavigationButtons();
    }

    createOptionElement(optionText, index) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        // Check if this option was previously selected
        const isSelected = this.userAnswers[this.currentQuestion] === index;
        if (isSelected) {
            optionDiv.classList.add('selected');
        }

        optionDiv.innerHTML = `
            <input type="radio" name="question${this.currentQuestion}" value="${index}" ${isSelected ? 'checked' : ''}>
            <div class="option-icon">${String.fromCharCode(65 + index)}</div>
            <div class="option-label">${optionText}</div>
        `;

        // Add click event listener
        optionDiv.addEventListener('click', () => this.selectOption(index, optionDiv));

        return optionDiv;
    }

    selectOption(optionIndex, optionElement) {
        // Remove selected class from all options
        const allOptions = this.optionsContainer.querySelectorAll('.option');
        allOptions.forEach(option => option.classList.remove('selected'));

        // Add selected class to clicked option
        optionElement.classList.add('selected');

        // Store user's answer
        this.userAnswers[this.currentQuestion] = optionIndex;

        // Update navigation buttons
        this.updateNavigationButtons();

        // Add smooth selection animation
        optionElement.style.transform = 'scale(0.98)';
        setTimeout(() => {
            optionElement.style.transform = '';
        }, 150);
    }

    updateNavigationButtons() {
        // Previous button
        this.prevBtn.disabled = this.currentQuestion === 0;

        // Next/Submit button
        const hasAnswer = this.userAnswers[this.currentQuestion] !== undefined;
        const isLastQuestion = this.currentQuestion === this.questions.length - 1;

        if (isLastQuestion) {
            this.nextBtn.style.display = 'none';
            this.submitBtn.style.display = 'flex';
            this.submitBtn.disabled = !hasAnswer;
        } else {
            this.nextBtn.style.display = 'flex';
            this.submitBtn.style.display = 'none';
            this.nextBtn.disabled = !hasAnswer;
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
            this.updateProgress();
        }
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
            this.updateProgress();
        }
    }

    submitQuiz() {
        this.calculateScore();
        this.showResults();
    }

    calculateScore() {
        this.score = 0;
        this.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correct) {
                this.score++;
            }
        });
    }

    showResults() {
        this.quizCompleted = true;
        this.showScreen('results');
        this.displayResults();
    }

    displayResults() {
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const correctAnswers = this.score;
        const incorrectAnswers = this.questions.length - this.score;

        // Update score display
        this.finalScore.textContent = this.score;
        this.scorePercentage.textContent = `${percentage}%`;
        this.correctAnswers.textContent = correctAnswers;
        this.incorrectAnswers.textContent = incorrectAnswers;

        // Update performance message and trophy
        this.updatePerformanceMessage(percentage);
        this.updateTrophyIcon(percentage);

        // Animate score circle
        this.animateScoreCircle(percentage);
    }

    updatePerformanceMessage(percentage) {
        let message = '';
        let title = '';

        if (percentage >= 90) {
            title = 'Outstanding!';
            message = 'Exceptional performance! You\'re a true quiz master!';
        } else if (percentage >= 80) {
            title = 'Excellent!';
            message = 'Great job! You have excellent knowledge!';
        } else if (percentage >= 70) {
            title = 'Good Work!';
            message = 'Well done! You have good knowledge!';
        } else if (percentage >= 60) {
            title = 'Not Bad!';
            message = 'Decent performance! Keep learning!';
        } else if (percentage >= 50) {
            title = 'Keep Trying!';
            message = 'You\'re getting there! Study more and try again!';
        } else {
            title = 'Try Again!';
            message = 'Don\'t give up! Practice makes perfect!';
        }

        this.resultsTitle.textContent = title;
        this.performanceMessage.textContent = message;
    }

    updateTrophyIcon(percentage) {
        const trophyIcon = this.trophyIcon;
        
        if (percentage >= 90) {
            trophyIcon.className = 'fas fa-crown';
            trophyIcon.style.color = '#ffd700';
        } else if (percentage >= 70) {
            trophyIcon.className = 'fas fa-trophy';
            trophyIcon.style.color = '#f093fb';
        } else if (percentage >= 50) {
            trophyIcon.className = 'fas fa-medal';
            trophyIcon.style.color = '#cd7f32';
        } else {
            trophyIcon.className = 'fas fa-star';
            trophyIcon.style.color = '#94a3b8';
        }
    }

    animateScoreCircle(percentage) {
        const scoreCircle = document.querySelector('.score-circle');
        const scoreNumber = this.finalScore;
        
        // Reset animation
        scoreCircle.style.transform = 'scale(0.8)';
        scoreNumber.style.transform = 'scale(0.8)';
        
        // Animate to final state
        setTimeout(() => {
            scoreCircle.style.transition = 'transform 0.5s ease';
            scoreNumber.style.transition = 'transform 0.5s ease';
            scoreCircle.style.transform = 'scale(1)';
            scoreNumber.style.transform = 'scale(1)';
        }, 100);

        // Animate number counting
        this.animateNumber(scoreNumber, 0, this.score, 1000);
    }

    animateNumber(element, start, end, duration) {
        const startTime = performance.now();
        const range = end - start;

        const updateNumber = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (range * easeOut));
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        };

        requestAnimationFrame(updateNumber);
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
    }

    updateScoreDisplay() {
        this.scoreDisplay.textContent = this.score;
    }

    retakeQuiz() {
        this.startQuiz();
    }

    goHome() {
        this.showScreen('welcome');
    }

    // Add smooth transitions between screens
    addScreenTransition(screen) {
        const currentScreen = this.getCurrentScreen();
        if (currentScreen) {
            currentScreen.style.opacity = '0';
            currentScreen.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                this.showScreen(screen);
                const newScreen = this.getCurrentScreen();
                if (newScreen) {
                    newScreen.style.opacity = '0';
                    newScreen.style.transform = 'translateY(20px)';
                    newScreen.style.transition = 'all 0.5s ease';
                    
                    setTimeout(() => {
                        newScreen.style.opacity = '1';
                        newScreen.style.transform = 'translateY(0)';
                    }, 50);
                }
            }, 250);
        } else {
            this.showScreen(screen);
        }
    }

    getCurrentScreen() {
        if (this.welcomeScreen.style.display !== 'none') return this.welcomeScreen;
        if (this.quizScreen.style.display !== 'none') return this.quizScreen;
        if (this.resultsScreen.style.display !== 'none') return this.resultsScreen;
        return null;
    }
}

// Initialize the quiz application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const quizApp = new QuizApp();
    
    // Add some additional interactive features
    addInteractiveFeatures(quizApp);
});

// Additional interactive features
function addInteractiveFeatures(quizApp) {
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (quizApp.quizScreen.style.display !== 'none') {
            switch(e.key) {
                case 'ArrowLeft':
                    if (!quizApp.prevBtn.disabled) {
                        quizApp.previousQuestion();
                    }
                    break;
                case 'ArrowRight':
                    if (!quizApp.nextBtn.disabled) {
                        quizApp.nextQuestion();
                    }
                    break;
                case 'Enter':
                    if (!quizApp.nextBtn.disabled) {
                        quizApp.nextQuestion();
                    } else if (!quizApp.submitBtn.disabled) {
                        quizApp.submitQuiz();
                    }
                    break;
                case '1':
                case '2':
                case '3':
                case '4':
                    const optionIndex = parseInt(e.key) - 1;
                    const options = quizApp.optionsContainer.querySelectorAll('.option');
                    if (options[optionIndex]) {
                        options[optionIndex].click();
                    }
                    break;
            }
        }
    });

    // Add option selection with keyboard (A, B, C, D)
    document.addEventListener('keydown', (e) => {
        if (quizApp.quizScreen.style.display !== 'none') {
            const key = e.key.toUpperCase();
            if (['A', 'B', 'C', 'D'].includes(key)) {
                const optionIndex = key.charCodeAt(0) - 65;
                const options = quizApp.optionsContainer.querySelectorAll('.option');
                if (options[optionIndex]) {
                    options[optionIndex].click();
                }
            }
        }
    });

    // Add hover effects for better UX
    const style = document.createElement('style');
    style.textContent = `
        .option:hover .option-icon {
            transform: scale(1.1);
        }
        
        .btn-primary:hover, .btn-secondary:hover, .btn-submit:hover {
            transform: translateY(-2px) scale(1.02);
        }
        
        .quiz-container:hover {
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);
}
