const question = [
    {
        question: ' Which CSS property is used to change the text color of an element?',
        answers: [
            { text: 'font-color', correct: false },
            { text: 'color', correct: true },
            { text: 'text-color', correct: false },
            { text: 'font-style', correct: false }
        ]
    },
    {
        question: ' Which value of the position property makes an element stay relative to the browser window?',
        answers: [
            { text: 'absolute', correct: false },
            { text: 'relative', correct: false },
            { text: 'fixed', correct: true },
            { text: 'static', correct: false }
        ]
    },
    {
        question: ' What does z-index control in CSS?',
        answers: [
            { text: 'text-size', correct: false },
            { text: 'Element visibility', correct: false },
            { text: 'Stack order of elements', correct: true },
            { text: 'Box-Shadow', correct: false }
        ]
    },
    {
        question: ' Which CSS property is used to control the space between lines of text?',
        answers: [
            { text: 'letter-spacing', correct: false },
            { text: 'line-height', correct: true },
            { text: 'text-spacing', correct: false },
            { text: 'word-spacing', correct: false }
        ]
    },
    {
        question: ' What is the default value of the position property?',
        answers: [
            { text: 'absolute', correct: false },
            { text: 'relative', correct: false },
            { text: 'fixed', correct: false },
            { text: 'static', correct: true }
        ]
    },
    {
        question: ' Which of the following units is relative in CSS?',
        answers: [
            { text: 'px', correct: false },
            { text: 'cm', correct: false },
            { text: 'em', correct: true },
            { text: 'mm', correct: false }
        ]
    },
    {
        question: ' How can you apply a style to all <p> elements inside a <div>?',
        answers: [
            { text: 'div + p {}', correct: false },
            { text: 'div.p {}', correct: false },
            { text: 'div > p {}', correct: false },
            { text: 'div p {}', correct: true }
        ]
    },
    {
        question: ' Which CSS property is used to make a website layout responsive?',
        answers: [
            { text: 'float', correct: false },
            { text: 'media', correct: false },
            { text: '@media', correct: true },
            { text: 'grid', correct: false }
        ]
    },
    {
        question: 'Which shorthand property sets all padding values at once?',
        answers: [
            { text: 'padding-all', correct: false },
            { text: 'all-padding', correct: false },
            { text: 'padding', correct: true },
            { text: 'padd', correct: false }
        ]
    },
    {
        question: ' What does inherit do in CSS?',
        answers: [
            { text: 'Applies a new style', correct: false },
            { text: 'Uses default browser style', correct: false },
            { text: 'Uses style from the parent element', correct: true },
            { text: 'Removes the style', correct: false }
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
