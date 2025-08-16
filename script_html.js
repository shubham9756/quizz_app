const question = [
    {
        question: 'What is the main role of HTML in web development?',
        answers: [
            { text: 'To process data', correct: false },
            { text: 'To style content', correct: false },
            { text: 'To structure and display content', correct: true },
            { text: 'To add animations', correct: false }
        ]
    },
    {
        question: 'What does HTML stand for?',
        answers: [
            { text: 'Hyperlinks and Text Markup Language', correct: false },
            { text: 'Home Tool Markup Language', correct: false },
            { text: 'HyperText Markup Language', correct: true },
            { text: 'Hyper Transfer Markup Language', correct: false }
        ]
    },
    {
        question: 'What type of language is HTML?',
        answers: [
            { text: 'Programming language', correct: false },
            { text: 'Styling language', correct: false },
            { text: 'Markup language', correct: true },
            { text: 'Scripting language', correct: false }
        ]
    },
    {
        question: 'Which part of a website does HTML mainly handle?',
        answers: [
            { text: 'Functionality and logic', correct: false },
            { text: 'Database and storage', correct: false },
            { text: 'Design and layout', correct: false },
            { text: 'Structure and content', correct: true }
        ]
    },
    {
        question: 'What is the purpose of the "head" section in an HTML document?',
        answers: [
            { text: 'To show visible content', correct: false },
            { text: 'To hold external and meta information', correct: true },
            { text: 'To run JavaScript', correct: false },
            { text: 'To display the page footer', correct: false }
        ]
    },
    {
        question: 'What is an attribute in HTML?',
        answers: [
            { text: 'A type of tag', correct: false },
            { text: 'A script block', correct: false },
            { text: 'A value assigned to modify tag behavior', correct: true },
            { text: 'A comment', correct: false }
        ]
    },
    {
        question: 'What is the correct file extension for HTML files?',
        answers: [
            { text: '.ht', correct: false },
            { text: '.html', correct: true },
            { text: '.hp', correct: false },
            { text: '.web', correct: false }
        ]
    },
    {
        question: 'What is the browser’s role when we open an HTML file?',
        answers: [
            { text: 'It compiles the file', correct: false },
            { text: 'It encrypts the file', correct: false },
            { text: 'It renders the content visually', correct: true },
            { text: 'It stores it in the database', correct: false }
        ]
    },
    {
        question: 'Which part of the HTML document is visible to users?',
        answers: [
            { text: 'The meta section', correct: false },
            { text: 'The head section', correct: false },
            { text: 'The body section', correct: true },
            { text: 'The title attribute', correct: false }
        ]
    },
    {
        question: 'Why is indentation and spacing used in HTML code?',
        answers: [
            { text: 'To increase page speed', correct: false },
            { text: 'To improve code readability', correct: true },
            { text: 'To change visual layout', correct: false },
            { text: 'To hide code from the browser', correct: false }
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
