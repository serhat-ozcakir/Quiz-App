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

function init(){
    document.getElementById("all-questions").innerHTML = questions.length;
     showQuestion();
}

function showQuestion(){
   if(currentQuestion >= questions.length){
      document.getElementById("endScreen").style.display = "block";
      document.getElementById("questionBody").style.display = "none";
      document.getElementById("amaunt-Of-Questions").innerHTML = questions.length;
      document.getElementById("right-amaunt-Of-Questions").innerHTML = rightQuestions;
     
      if(rightQuestions < 3){
      document.getElementById("testResult").innerHTML +=  "<span style='color:red'><b>Leider haben Sie es nicht geschafft</b></span> "

      } else{
        document.getElementById("testResult").innerHTML += "<span style='color:green'><b>Glünckwusch! Sie sind erfolgreich</b></span> "
      }


  } else{

    document.getElementById("orderQuestion").innerHTML = currentQuestion + 1;
      let question = questions[currentQuestion];
      document.getElementById("questionText").innerHTML = question["question"];
      document.getElementById("answer_1").innerText = question["answer_1"];
      document.getElementById("answer_2").innerText = question["answer_2"];
      document.getElementById("answer_3").innerText = question["answer_3"];
      document.getElementById("answer_4").innerText = question["answer_4"];   
      answer(selection)
  }
}

function answer(selection){
    let question = questions[currentQuestion];
    console.log(`${selection} tiklandi`);
    let selectedQuestionNumber = selection.slice(-1)
    let idOfRightAnswer = `answer_${question["right_answer"]}` 
    
    if(selectedQuestionNumber === question["right_answer"]){
      console.log("richtig");
      rightQuestions++;
      document.getElementById(selection).parentNode.classList.add("bg-success")
    }else{
      console.log("false");
       document.getElementById(selection).parentNode.classList.add("bg-danger")
       document.getElementById(idOfRightAnswer).parentNode.classList.add("bg-success")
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
