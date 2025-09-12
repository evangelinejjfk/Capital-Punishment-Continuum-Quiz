/* ---------- DATA: 20 statements with tooltip + simple scenario ---------- */
const statements = [
  {text:"The death penalty should be mandatory for the murder of a police officer.",
   sign:1,
   info:"H.R. 3153 (2023) proposes automatic death for killing an on-duty officer.",
   scenario:"A person shoots and kills a police officer during a traffic stop. Under this rule the jury must give the death penalty, not life."},

  {text:"Executions must occur within 10 years of sentencing to serve as a real deterrent.",
   sign:1,
   info:"Texas leaders asked DOJ (2024) to shorten federal appeals.",
   scenario:"Someone sentenced to death in 2016 would have to be executed by 2026."},

  {text:"People with serious mental illness at the time of the crime should NOT be eligible for execution.",
   sign:-1,
   info:"Ohio (2021) and Kentucky (2022) ban executions of the seriously mentally ill.",
   scenario:"A man with severe schizophrenia kills while hearing voices. He would get life without parole, not death."},

  {text:"All capital juries should be unanimous to impose a death sentence.",
   sign:-1,
   info:"Florida dropped unanimity in 2023; a new bill tries to restore it.",
   scenario:"If one juror votes for life, the defendant gets life—no death sentence."},

  {text:"States should be able to use the death penalty for child rape that does not result in death.",
   sign:1,
   info:"Tennessee HB 2245 (2024) challenges a 2008 Supreme Court ban.",
   scenario:"A repeat offender rapes an 8-year-old who survives. Prosecutors could still seek death."},

  {text:"States should impose a moratorium until up-to-date racial-bias studies are completed.",
   sign:-1,
   info:"California’s 2025 bill calls for new bias research.",
   scenario:"Executions stop until a study shows race does not affect who gets death."},

  {text:"A firing-squad or nitrogen option should be offered when lethal-injection drugs aren’t available.",
   sign:1,
   info:"Alabama used nitrogen gas in 2024; South Carolina allows firing squad.",
   scenario:"The prison can’t get injection drugs, so the warden uses nitrogen gas instead of delaying."},

  {text:"A person under 21 years old at the time of the offense should be exempt from capital punishment.",
   sign:-1,
   info:"Advocates say brains are still developing until about 25.",
   scenario:"An 18-year-old who commits murder could only get life without parole."},

  {text:"Capital punishment should be abolished nationwide and replaced by life without parole.",
   sign:-1,
   info:"Federal Death Penalty Abolition Act (2023) proposes this change.",
   scenario:"Every death-row prisoner’s sentence becomes life without parole; no future death sentences are allowed."},

  {text:"Victims’ families should have a binding voice in choosing death or life-without-parole.",
   sign:1,
   info:"Victims’ Families Rights Act (2023) expands family input in federal cases.",
   scenario:"If the victim’s parents ask for death, prosecutors must follow that wish unless a judge says no."},

  {text:"DNA evidence must be tested—at state expense—whenever it exists in a capital case.",
   sign:-1,
   info:"Innocence Protection Act (2004) supports DNA testing.",
   scenario:"Before an execution, untested hair from the crime scene must get DNA testing paid for by the state."},

  {text:"The death penalty should be expanded to cover large-scale fentanyl trafficking that causes deaths.",
   sign:1,
   info:"A 2025 draft bill adds fentanyl deaths to capital crimes.",
   scenario:"A dealer’s fentanyl causes many overdoses. The dealer could face the death penalty."},

  {text:"Capital defendants must have lawyers who meet stricter experience standards than in other felonies.",
   sign:-1,
   info:"ABA guidelines call for specially trained defense lawyers.",
   scenario:"A lawyer with no death-penalty experience can’t lead the defense; the court must appoint a qualified lawyer."},

  {text:"Televising executions would increase deterrence and should be allowed.",
   sign:1,
   info:"Some California bills proposed live broadcasts of executions.",
   scenario:"The state streams the execution online so the public can watch."},

  {text:"Life-without-parole provides sufficient public safety in all cases.",
   sign:-1,
   info:"Supporters say LWOP keeps dangerous people locked up forever.",
   scenario:"A serial killer is sentenced to life without parole. Supporters say this protects the public without execution."},

  {text:"States should pause executions until wrongful-conviction rates fall below 0.1 %.",
   sign:-1,
   info:"Innocence Project lists 191 death-row exonerations since 1973.",
   scenario:"Executions stop until experts show fewer than 1 wrong death sentence per 1,000 cases."},

  {text:"Execution warrants should list two backup methods to avoid last-minute delays.",
   sign:1,
   info:"South Carolina requires inmates to choose among three methods.",
   scenario:"If lethal injection is blocked, the same warrant lets the prison use a firing squad."},

  {text:"Public funds should NOT pay for any part of a capital appeal.",
   sign:1,
   info:"Ohio SB 134 (2025) aims to cut state money for some appeals.",
   scenario:"The inmate must raise private funds for appeal lawyers and experts; tax money is not used."},

  {text:"Restorative-justice meetings should replace executions when both sides agree.",
   sign:-1,
   info:"Some states test restorative-justice in serious cases.",
   scenario:"The offender meets with the victim’s family. If the family forgives, the sentence changes to life without parole."},

  {text:"Every death-row prisoner should get at least one clemency hearing before an independent board.",
   sign:-1,
   info:"Pennsylvania’s Board of Pardons hears every capital case.",
   scenario:"Before any execution, the inmate can ask a special board for mercy."},
];

/* ---------- STATE & ELEMENTS ---------- */
let idx = 0, total = 0;
const answered = [];

const introSection  = document.getElementById("introSection");
const startSection  = document.getElementById("startSection");
const quizSection   = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");
const statementText = document.getElementById("statementText");
const choiceBtns    = document.querySelectorAll("#choices button");
const progressBar   = document.getElementById("progressBar");
const resultText    = document.getElementById("resultText");
const promptText    = document.getElementById("discussionPrompt");
const whyPrompt     = document.getElementById("whyPrompt");
const driverList    = document.getElementById("driverList");
const citationsBox  = document.getElementById("citations");
const factPanel     = document.getElementById("factPanel");

/* ---------- HELPERS ---------- */
const updateProgress = () =>
  progressBar.style.width = ((idx / statements.length) * 100) + "%";

const band = score =>
  score>=30 ?"Retributive Maximizer":
  score>=10 ?"Retention with Reforms":
  score>-10 ?"Mixed / Case-by-Case":
  score>-30 ?"Moratorium / Extreme Limits":
  "Abolitionist";

const bandExplain = {
  "Retributive Maximizer"      :"You want executions used more often and carried out faster.",
  "Retention with Reforms"     :"You support keeping the death penalty, but only with stronger safeguards.",
  "Mixed / Case-by-Case"       :"You see pros and cons both ways and would decide case by case.",
  "Moratorium / Extreme Limits":"You’d keep it on the books but use it only in the rarest situations.",
  "Abolitionist"               :"You believe the state should never execute anyone."
};

const promptClean = {
  "Retributive Maximizer"      :"What extra safeguard, if any, would you still accept?",
  "Retention with Reforms"     :"Which single safeguard is most important before an execution can proceed?",
  "Mixed / Case-by-Case"       :"Name one fact that could push you firmly for or against the death penalty.",
  "Moratorium / Extreme Limits":"What might convince you to allow an execution at least occasionally?",
  "Abolitionist"               :"Is there any scenario where you would allow an execution? Why or why not?"
};

/* ---------- RENDER ---------- */
function showStatement() {
  const s = statements[idx];
  statementText.innerHTML = `
    ${s.text}
    <button class="infoBtn" data-info="${s.info}">ⓘ</button>
    <div class="infoText"></div>
    <details class="scenario"><summary>Example scenario</summary>${s.scenario}</details>
  `;
  updateProgress();
}

/* ---------- TOP DRIVERS ---------- */
function topDrivers(){
  const impacts = answered
    .sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta))
    .slice(0,3);
  driverList.innerHTML = impacts.map(i=>
    `<li>${i.text} (<strong>${i.delta>0?"+":""}${i.delta}</strong>)</li>`
  ).join("");
}

/* ---------- FLOW CONTROL ---------- */
/* auto-start timer */
const introTimer=setTimeout(()=>{
  introSection.hidden=true;startSection.hidden=false;
},30000);

document.getElementById("introNextBtn")
  .addEventListener("click",()=>{
    clearTimeout(introTimer);
    introSection.hidden=true;startSection.hidden=false;
});

document.getElementById("startBtn")
  .addEventListener("click",()=>{
    startSection.hidden=true;quizSection.hidden=false;
    showStatement();
});

choiceBtns.forEach(btn=>btn.addEventListener("click",()=>{
  const val = Number(btn.dataset.value);
  const s   = statements[idx];
  const delta = val*s.sign;
  total += delta;
  answered.push({text:s.text,delta});

  if(++idx < statements.length){
    showStatement();
  }else{
    quizSection.hidden=true;resultSection.hidden=false;
    const bandName=band(total);
    resultText.innerHTML=`
      <strong>Your Score: ${total} pts</strong><br>
      <span class="band">${bandName}</span><br>${bandExplain[bandName]}
    `;
    whyPrompt.textContent=
      "This prompt helps you spot the one piece of evidence that could change your view.";
    promptText.textContent=promptClean[bandName];
    topDrivers();
  }
}));

/* info button toggle */
statementText.addEventListener("click",e=>{
  if(e.target.classList.contains("infoBtn")){
    const box=e.target.nextElementSibling;
    box.textContent=e.target.dataset.info;
    box.style.display=box.style.display==="block"?"none":"block";
  }
});

document.getElementById("restartBtn")
  .addEventListener("click",()=>{
    idx=total=0;answered.length=0;
    progressBar.style.width=0;
    resultSection.hidden=true;startSection.hidden=false;
});

document.getElementById("toggleCitations")
  .addEventListener("click",()=>citationsBox.hidden=!citationsBox.hidden);

document.getElementById("factToggle")
  .addEventListener("click",()=>factPanel.hidden=!factPanel.hidden);