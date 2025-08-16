const question = [
    {
        question: 'What is the correct syntax to print a message in the browser console?',
        answers: [
            { text: 'console.print()', correct: false },
            { text: 'print()', correct: false },
            { text: 'console.log()', correct: true },
            { text: 'log.console()', correct: false }
        ]
    },
     {
        question: 'Which keyword is used to define a function in JavaScript?',
        answers: [
            { text: 'function', correct: true },
            { text: 'def', correct: false },
            { text: 'fun', correct: false },
            { text: 'method', correct: false }
        ]
    },
    {
        question: 'Which symbol is used for comments in JavaScript?',
        answers: [
            { text: '//', correct: true },
            { text: '/*', correct: false },
            { text: '****', correct: false },
            { text: '#', correct: false }
        ]
    },
    {
        question: 'How do you declare a variable in JavaScript?',
        answers: [
            { text: 'var myVar;', correct: true },
            { text: 'variable myVar;', correct: false },
            { text: 'v myVar;', correct: false },
            { text: 'letVar myVar;', correct: false }
        ]
    },
    {
        question: 'Which keyword is used to create a constant variable?',
        answers: [
            { text: 'var', correct: false },
            { text: 'let', correct: false },
            { text: 'const', correct: true },
            { text: 'constant', correct: false }
        ]
    },
    {
        question: 'Which method can be used to get an element by ID?',
        answers: [
            { text: 'getElement("id")', correct: false },
            { text: 'getElementById()', correct: true },
            { text: 'querySelectorAll()', correct: false },
            { text: 'getId()', correct: false }
        ]
    },
    {
        question: 'What will `typeof null` return?',
        answers: [
            { text: '"null"', correct: false },
            { text: '"object"', correct: true },
            { text: '"undefined"', correct: false },
            { text: '"boolean"', correct: false }
        ]
    },
    {
        question: 'How can you convert a string to a number in JavaScript?',
        answers: [
            { text: 'parseInt()', correct: true },
            { text: 'toInteger()', correct: false },
            { text: 'NumberConvert()', correct: false },
            { text: 'getInt()', correct: false }
        ]
    },
    {
        question: 'Which event occurs when a user clicks on an HTML element?',
        answers: [
            { text: 'onchange', correct: false },
            { text: 'onmouseover', correct: false },
            { text: 'onmouseclick', correct: false },
            { text: 'onclick', correct: true }
        ]
    },
    {
        question: 'What is the correct way to write an array in JavaScript?',
        answers: [
            { text: 'let arr = "1, 2, 3"', correct: false },
            { text: 'let arr = (1, 2, 3)', correct: false },
            { text: 'let arr = [1, 2, 3]', correct: true },
            { text: 'let arr = {1, 2, 3}', correct: false }
        ]
    }
];

const questionElement = document.getElementById('question');
const answerButton = document.getElementById('answer_buttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = 'Next';
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = question[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add('btn');
        answerButton.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener('click',selectAnswer);

    });
}

function resetState() {
    nextButton.style.display = 'none';
    while (answerButton.firstChild) {
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const  selectBtn =  e.target;
    const isCorrect =selectBtn.dataset.correct === 'true';
    if(isCorrect){
        selectBtn.classList.add('correct')
        score++;
    }else{
        selectBtn.classList.add('incorrect')

    }
    Array.from(answerButton.children).forEach(button =>{
        if(button.dataset.correct ==='true'){
            button.classList.add('correct')
        }
        button.disabled = true;

    })
    nextButton.style.display = 'block'
}
function showScore(){
    resetState()
       questionElement.innerHTML = `You Scored ${score} out of ${question.length}!`

        nextButton.innerHTML ="Play Again";
        nextButton.style.display ="block"
    
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < question.length){
            showQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener('click',()=>{
    if(currentQuestionIndex < question.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
startQuiz();
