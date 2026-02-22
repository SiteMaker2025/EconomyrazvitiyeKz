const questions = [
{q:"1. Какое место по территории занимала Казахская ССР в СССР?",
a:["1-е","2-е","3-е","5-е"],correct:1},

{q:"2. Какую часть территории СССР занимал Казахстан?",
a:["1/5","1/10","1/8","1/3"],correct:2},

{q:"3. По численности населения Казахстан занимал среди республик СССР:",
a:["2-е место","3-е место","4-е место","6-е место"],correct:2},

{q:"4. Сколько процентов населения СССР составлял Казахстан?",
a:["4%","6%","10%","12%"],correct:1},

{q:"5. Что составляло 97% экспорта Казахстана?",
a:["Техника","Продовольствие","Сырье и полуфабрикаты","Одежда"],correct:2},

{q:"6. Сколько промышленных предприятий находилось под контролем Центра?",
a:["50%","70%","80%","95%"],correct:3},

{q:"7. В 90-х годах уровень экономики понизился на:",
a:["30%","40%","55%","60%"],correct:2},

{q:"8. Объем грузоперевозок упал до:",
a:["80%","70%","60%","50%"],correct:2},

{q:"9. Запасы нефти в Каспийском море оцениваются в:",
a:["3 млрд тонн","6,1 млрд тонн","10 млрд тонн","1 млрд тонн"],correct:1},

{q:"10. Запасы газа в Каспийском море оцениваются в:",
a:["2 трлн кубометров","4 трлн кубометров","6 трлн кубометров","8 трлн кубометров"],correct:2},

{q:"11. Казахстан входил в десятку стран мира по запасам свинца, цинка и нефти.",
a:["Верно","Неверно"],correct:0},

{q:"12. Экономические связи после распада СССР не нарушались.",
a:["Верно","Неверно"],correct:1},

{q:"13. В стране была введена карточная система на продукты питания.",
a:["Верно","Неверно"],correct:0},

{q:"14. Рабочие регулярно и вовремя получали зарплату.",
a:["Верно","Неверно"],correct:1},

{q:"15. Национальный банк получил независимый статус.",
a:["Верно","Неверно"],correct:0}
];

const form = document.getElementById("quizForm");
const progress = document.getElementById("progress");

let answers = {};
let checked = false;

questions.forEach((item,index)=>{

  const div=document.createElement("div");
  div.className="question";

  let html=`<div class="question-title">${item.q}</div><div class="answers">`;

  item.a.forEach((ans,i)=>{
    html+=`
      <label>
        <input type="radio" name="q${index}" value="${i}"
        onchange="selectAnswer(${index},${i})">
        ${ans}
      </label>
    `;
  });

  html+="</div>";
  div.innerHTML=html;
  form.appendChild(div);

});


function selectAnswer(q,a){

  if(checked) return;

  answers[q]=a;
  updateProgress();

}

function updateProgress(){

  const count=Object.keys(answers).length;
  progress.style.width=(count/questions.length*100)+"%";

}


function checkAnswers(){

  if(checked) return;

  let score=0;

  questions.forEach((q,i)=>{
    if(answers[i]==q.correct) score++;
  });

  document.getElementById("result").innerText=
    `Ваш результат: ${score} из ${questions.length}`;

  document.querySelectorAll("input").forEach(i=>i.disabled=true);

  checked=true;

}
