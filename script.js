let questions = [
  {
    "question": "In welchem Tag wird der Seitentitel (der im Browser-Tab angezeigt wird) in HTML definiert?",
    "answer_1": "<header>",
    "answer_2": "<title>",
    "answer_3": "<h1>",
    "answer_4": "<head>",
    "right_answer": "2"
  },
  {
    "question": "Welcher CSS-Selektor hat die höchste Spezifität?",
    "answer_1": "Ein Elementselektor (z. B. div)",
    "answer_2": "Ein Klassenselektor (z. B. .btn)",
    "answer_3": "Ein ID-Selektor (z. B. #header)",
    "answer_4": "Der universelle Selektor (*)",
    "right_answer": "3"
  },
  {
    "question": "Welche Eigenschaft wird in CSS Flexbox verwendet, um Inhalte horizontal zu zentrieren?",
    "answer_1": "align-items: center;",
    "answer_2": "justify-content: center;",
    "answer_3": "text-align: center;",
    "answer_4": "place-items: center;",
    "right_answer": "2"
  },
  {
    "question": "Was ist der grundlegende Unterschied zwischen == und === in JavaScript?",
    "answer_1": "== führt eine Typumwandlung durch; === nicht und vergleicht auch die Typen",
    "answer_2": "== wird nur für Objekte verwendet; === nur für primitive Werte",
    "answer_3": "== ist schneller; === ist langsamer",
    "answer_4": "Es gibt keinen Unterschied",
    "right_answer": "1"
  },
  {
    "question": "Welche Methode wird verwendet, um ein DOM-Event zu überwachen?",
    "answer_1": "element.addEventListener('click', handler);",
    "answer_2": "element.on('click', handler);",
    "answer_3": "document.listen('click', handler);",
    "answer_4": "window.bind('click', handler);",
    "right_answer": "1"
  }
]

let rightQuestions = 0
let currentQuestion = 0;

let AUDIO_SUCCESS = new Audio('audio/success.mp3');
let AUDIO_FAIL = new Audio('audio/fail.mp3');

function init(){
    document.getElementById("all-questions").innerHTML = questions.length;
     showQuestion();
}

function showQuestion(){
   if(currentQuestion >= questions.length){
      showEndScreen()
      showFailResult()
     
  } else{
      updatetoNextQuestion()
  }
}

function showFailResult(){
   if(rightQuestions < 3){
      document.getElementById("testResult").innerHTML +=  "<span style='color:red'><b>Leider haben Sie es nicht geschafft</b></span> "
        document.getElementById("header-image").src = "img/fail.jpg";
        document.getElementById("restartButton").classList.add("btn-danger")
      } else{
        document.getElementById("testResult").innerHTML += "<span style='color:green'><b>Glünckwusch! Sie sind erfolgreich</b></span> "
        document.getElementById("header-image").src = "img/winner.jpg";
         document.getElementById("restartButton").classList.add("btn-success")
      }
}

function answer(selection){
    let question = questions[currentQuestion];
    let selectedQuestionNumber = selection.slice(-1)
    let idOfRightAnswer = `answer_${question["right_answer"]}` 
    if(selectedQuestionNumber === question["right_answer"]){
      AUDIO_SUCCESS.play()
      rightQuestions++;
      document.getElementById(selection).parentNode.classList.add("bg-success")
    }else{
       document.getElementById(selection).parentNode.classList.add("bg-danger")
       document.getElementById(idOfRightAnswer).parentNode.classList.add("bg-success")
       AUDIO_FAIL.play();
    }
    document.getElementById("nextButton").disabled = false;
}

function nextQuestion(){
 console.log(orderQuestion);
  currentQuestion++;
  document.getElementById("nextButton").disabled = true;
  resetanswerButton()
  showQuestion();
}

function resetanswerButton(){
  document.getElementById("answer_1").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_1").parentNode.classList.remove("bg-success");
  document.getElementById("answer_2").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_2").parentNode.classList.remove("bg-success");
  document.getElementById("answer_3").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_3").parentNode.classList.remove("bg-success");
  document.getElementById("answer_4").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_4").parentNode.classList.remove("bg-success");
}

function restartGame(){
   document.getElementById("header-image").src = "img/pencil.jpg";
    document.getElementById("endScreen").style.display = "none";
    document.getElementById("questionBody").style.display = "block";
    document.getElementById("testResult").innerHTML = "";
    document.getElementById("restartButton").classList.remove("btn-danger")
    document.getElementById("restartButton").classList.remove("btn-danger")
   rightQuestions = 0
   currentQuestion = 0;

   init();
}

function showEndScreen(){
      document.getElementById("endScreen").style.display = "block";
      document.getElementById("questionBody").style.display = "none";
      document.getElementById("amaunt-Of-Questions").innerHTML = questions.length;
      document.getElementById("right-amaunt-Of-Questions").innerHTML = rightQuestions;
}

function updatetoNextQuestion(){
  updateProgressbar()

    let question = questions[currentQuestion];
      document.getElementById("orderQuestion").innerHTML = currentQuestion + 1;
      document.getElementById("questionText").innerHTML = question["question"];
      document.getElementById("answer_1").innerText = question["answer_1"];
      document.getElementById("answer_2").innerText = question["answer_2"];
      document.getElementById("answer_3").innerText = question["answer_3"];
      document.getElementById("answer_4").innerText = question["answer_4"];   
      answer(selection)
}

function updateProgressbar(){
    let percent = (currentQuestion + 1) / questions.length ;
    percent = percent*100;
    document.getElementById("progress-bar").innerHTML = `${percent} %`;
    document.getElementById("progress-bar").style = `width:${percent}%`;
    console.log(`prozent`, percent);

}