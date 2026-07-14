const question = [
    {
        question: "Which is the largest animal in the world",
        answer: [
            { text: "Shark", correct: false},
            { text: "Blue whale", correct: true},
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false},
        ]
    },
    {
         question: "Which is the smallest country in the world",
        answer: [
            { text: "Vatican city", correct: true},
            { text: "Bhutan", correct: false},
            { text: "Nepal", correct: false },
            { text: "Shri Lanka", correct: false} 
        ]
    },
    {
        question: "Which is the largest desert in the world",
        answer: [
            { text: "Kahalari", correct: false},
            { text: "Gobi", correct: false},
            { text: "Sahara", correct: false },
            { text: "Antartica", correct: true}, 
         ]  
    },
    {
        question: "Which is the smallest continent animal in the world",
        answer: [
            { text: "Asia", correct: false},
            { text: "Arctic", correct: false},
            { text: "Australia", correct: true },
            { text: "Europe", correct: false}, 
         ]  
    }
]; 
const questionElement = document.getElementById("question");
const answerbutton = document.getElementById("answer-button");
const nextbutton = document.getElementById("next-btn");

let currentquestionindex = 0
let score = 0;

function startQuiz(){
    currentquestionindex = 0;
    score = 0;
    nextbutton.innerHTML = "Next";
    showquestion();
}
function showquestion(){
    resetstate();
    let currentquestion = question[currentquestionindex];
    let questionNo = currentquestionindex + 1;
    questionElement.innerHTML = questionNo + "." + currentquestion.question

    currentquestion.answer.forEach(answer => {
         const button = document.createElement("button");
         button.innerHTML = answer.text;
         button.classList.add("btn")
         answerbutton.appendChild(button);
         if(answer.correct){
            button.dataset.correct = answer.correct;
         }
         button.addEventListener("click", selectanswer)
    });
}

function resetstate(){
    nextbutton.style.display = "none";
    while(answerbutton.firstChild){
        answerbutton.removeChild(answerbutton.firstChild);
    }
}
function selectanswer(e){
    const selectedbtn = e.target;
    const iscorrect = selectedbtn.dataset.correct === "true";
    if(iscorrect){
        selectedbtn.classList.add("correct");
        score++
    } else {
        selectedbtn.classList.add("incorrect");
    }
    Array.from(answerbutton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextbutton.style.display = "block";
} 
function showscore (){
    resetstate();
    questionElement.innerHTML = `You scored ${score} out of ${question.length}!`;
    nextbutton.innerHTML = 'Play again';
    nextbutton.style.display = "block";
}
function handleNextbutton(){
    currentquestionindex++;
    if(currentquestionindex < question.length){
        showquestion();
    }
    else {
        showscore();
    }
}
nextbutton.addEventListener("click", ()=>{
    if(currentquestionindex < question.length){
        handleNextbutton();
    }
    else{
        startQuiz()
    }
});

startQuiz();
