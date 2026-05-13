const quizData = [
  {
    question: "Which language is used for styling web pages?",
    answers: ["HTML", "CSS", "JavaScript", "Python"],
    correct: "CSS"
  },
  {
    question: "Which keyword is used to declare variables in JS?",
    answers: ["var", "let", "const", "All"],
    correct: "All"
  },
  {
    question: "Which method is used to select element by ID?",
    answers: [
      "querySelector()",
      "getElementById()",
      "getElementsByClassName()",
      "innerHTML"
    ],
    correct: "getElementById()"
  }
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

let currentQuestion = 0;
let score = 0;

function loadQuestion(){
  
    answersEl.innerHTML = '';
    const currentQuiz = quizData[currentQuestion];
    questionEl.innerText = currentQuiz.question;
    currentQuiz.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer;
        button.classList.add("answer-btn");
        button.addEventListener("click",function(){
            selectAnswer(button,currentQuiz.correct)
        });
        answersEl.appendChild(button);
    })
}
function selectAnswer(button,correctAnswer){
    console.log(button)
    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach(btn => {
        btn.disabled = true;
        if(btn.innerText === correctAnswer){
            btn.classList.add("correct");
        }
    })
    if(button.innerText === correctAnswer){
        score++;
    } else {
        button.classList.add("wrong");
    }
}
nextBtn.addEventListener("click",()=>{
    currentQuestion++;
    if(currentQuestion < quizData.length){
        loadQuestion();
    } else {
        showResult();
    }
})
function showResult(){
    questionEl.style.display = 'none';
    answersEl.style.display = 'none';
    nextBtn.style.display = 'none';
    resultEl.innerHTML = `
    Quiz Completed! <br>
    Your Score: ${score}/${quizData.length}
    `;
    const restart = document.createElement('button');
    restart.innerText = 'Restart';
    restart.style.display = 'block';
    restart.classList.add('restart')
    restart.addEventListener('click',()=>{
       window.location.reload();
    })
    resultEl.appendChild(restart);
}
loadQuestion();
