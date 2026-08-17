const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function go(id){const el=$("#"+id);if(el){el.scrollIntoView({behavior:"smooth",block:"start"});$("#mainNav").classList.remove("open")}}
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#menuBtn").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#quickBtn").addEventListener("click",()=>alert("Matututuhan mo ang pandiwa, magkasingkahulugan, magkasalungat, iba't ibang tekstong impormatibo, paksa, pangunahing ideya, sumusuportang ideya, at pagpapahalaga sa wikang Filipino."));

function confetti(){
 const box=$("#confetti"); box.innerHTML="";
 for(let i=0;i<90;i++){let p=document.createElement("i");p.className="piece";p.style.left=Math.random()*100+"%";p.style.top="-20px";p.style.animationDelay=Math.random()*.7+"s";p.style.background=`hsl(${Math.random()*360},80%,60%)`;p.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(p)}
 setTimeout(()=>box.innerHTML="",2300)
}

// WIKA LAB
const wordQs=[
 {q:"Alin ang pandiwa?",c:["masaya","tumakbo","mabait"],a:"tumakbo"},
 {q:"Alin ang magkasingkahulugan?",c:["masaya — maligaya","mataas — mababa","mabilis — mabagal"],a:"masaya — maligaya"},
 {q:"Alin ang magkasalungat?",c:["maliit — munting","maganda — marikit","mainit — malamig"],a:"mainit — malamig"},
 {q:"Alin ang pandiwa?",c:["sumulat","lapis","aklat"],a:"sumulat"},
 {q:"Alin ang magkasingkahulugan?",c:["mabilis — matulin","malaki — maliit","araw — gabi"],a:"mabilis — matulin"},
 {q:"Alin ang magkasalungat?",c:["masaya — maligaya","mabuti — masama","mabilis — matulin"],a:"mabuti — masama"}
];
let wi=0,ws=0,locked=false;
function renderWord(){
 locked=false;$("#wordFeedback").textContent="";$("#wordNext").hidden=true;
 let x=wordQs[wi];$("#wordQuestion").textContent=x.q;$("#wordScore").textContent=`${ws} / 6`;
 $("#wordChoices").innerHTML=x.c.map(v=>`<button class="choice">${v}</button>`).join("");
 $$("#wordChoices .choice").forEach(b=>b.onclick=()=>checkWord(b,x.a));
}
function checkWord(btn,a){if(locked)return;locked=true;if(btn.textContent===a){btn.classList.add("correct");ws++;$("#wordFeedback").textContent="Tama! Mahusay na detective! 🎉";confetti()}else{btn.classList.add("wrong");$("#wordFeedback").textContent=`Hindi iyon. Ang tamang sagot ay “${a}”.`;$$("#wordChoices .choice").find(x=>x.textContent===a)?.classList.add("correct")}$("#wordScore").textContent=`${ws} / 6`;$("#wordNext").hidden=false}
$("#wordNext").onclick=()=>{wi++;if(wi<wordQs.length)renderWord();else{$("#wordQuestion").textContent="Natapos mo ang Wika Lab!";$("#wordChoices").innerHTML="";$("#wordNext").hidden=true;$("#wordFeedback").textContent=`Iskor: ${ws} / 6. Balikan ang mga konsepto kung nais mong magsanay muli.`}}
renderWord();

// READER
const answers={
 topic:"Paksa: ang paggamit at kahalagahan ng wikang Filipino sa paaralan.",
 main:"Pangunahing ideya: Nakakatulong ang wikang Filipino sa malinaw na pagbabahagi ng ideya at pagkakaunawaan sa paaralan.",
 support:"Sumusuportang ideya: Ginagamit ito sa pagbabahagi ng ideya, pagtatanong, pakikinig, at pakikipagtulungan."
};
$$(".detect").forEach(b=>b.onclick=()=>$("#readerAnswer").textContent=answers[b.dataset.answer]);

// IDEA SORTING
const ideaQs=[
 {t:"“Wikang Filipino sa paaralan”",a:"Paksa"},
 {t:"“Mahalaga ang Filipino sa paaralan dahil nakatutulong ito sa pagkakaunawaan.”",a:"Pangunahing Ideya"},
 {t:"“Ginagamit ito sa pagtatanong at pagbabahagi ng ideya.”",a:"Sumusuportang Ideya"},
 {t:"“Pagpapahalaga sa wikang pambansa”",a:"Paksa"}
];
let si=0;
function renderSort(){
 if(si>=ideaQs.length){$("#ideaChoices").innerHTML="<div class='sort-item'>🏆 Natapos mo ang Idea Hunter!</div>";return}
 let x=ideaQs[si];$("#ideaChoices").innerHTML=`<div class="sort-item"><b>${x.t}</b><div class="sort-buttons">${["Paksa","Pangunahing Ideya","Sumusuportang Ideya"].map(v=>`<button data-v="${v}">${v}</button>`).join("")}</div></div>`;
 $$("#ideaChoices button").forEach(b=>b.onclick=()=>{if(b.dataset.v===x.a){$("#ideaFeedback").textContent="Tama! 🎯";confetti();si++;setTimeout(renderSort,450)}else $("#ideaFeedback").textContent="Subukan muli. Tanungin: ito ba ang pinag-uusapan, pinakamahalagang mensahe, o detalye/patunay?"})
}
renderSort();

// QUIZ
const quiz=[
 {q:"Ano ang tawag sa salitang nagsasaad ng kilos o galaw?",c:["Pandiwa","Pangngalan","Pang-uri"],a:"Pandiwa"},
 {q:"Alin ang magkasingkahulugan?",c:["masaya—maligaya","mataas—mababa","gabi—araw"],a:"masaya—maligaya"},
 {q:"Alin ang magkasalungat?",c:["mabilis—matulin","mabuti—masama","masaya—maligaya"],a:"mabuti—masama"},
 {q:"Ano ang pangunahing layunin ng impormatibong teksto?",c:["Magbigay-kaalaman","Magpatawa lamang","Maglaro"],a:"Magbigay-kaalaman"},
 {q:"Anong teksto ang nagbababala tungkol sa posibleng panganib?",c:["Talastas","Babala","Ulat-panahon"],a:"Babala"},
 {q:"Ano ang paksa?",c:["Pinag-uusapan sa teksto","Lahat ng detalye","Pamagat lamang"],a:"Pinag-uusapan sa teksto"},
 {q:"Ano ang sumusuportang ideya?",c:["Detalye o halimbawa na nagpapatibay","Pinakamalaking pamagat","Pangalan ng may-akda"],a:"Detalye o halimbawa na nagpapatibay"},
 {q:"Paano maipakikita ng bata ang pagpapahalaga sa wikang Filipino?",c:["Gamitin ito nang wasto at may paggalang","Iwasan ito palagi","Huwag makinig sa iba"],a:"Gamitin ito nang wasto at may paggalang"}
];
let qi=0,qs=0,qLocked=false;
function renderQuiz(){
 qLocked=false;$("#qFeedback").textContent="";$("#qNext").hidden=true;
 if(qi>=quiz.length){showResult();return}
 let x=quiz[qi];$("#qNum").textContent=`${qi+1} / ${quiz.length}`;$("#qScore").textContent=qs;$("#qProgress").style.width=((qi)/quiz.length*100)+"%";$("#qText").textContent=x.q;
 $("#qChoices").innerHTML=x.c.map(v=>`<button class="quiz-choice">${v}</button>`).join("");
 $$("#qChoices .quiz-choice").forEach(b=>b.onclick=()=>checkQuiz(b,x.a));
}
function checkQuiz(btn,a){if(qLocked)return;qLocked=true;if(btn.textContent===a){btn.classList.add("correct");qs++;$("#qFeedback").textContent="Tama! Ang galing! 🌟";confetti()}else{btn.classList.add("wrong");$("#qFeedback").textContent=`Balikan ang ideya. Tamang sagot: “${a}”.`;$$("#qChoices .quiz-choice").find(x=>x.textContent===a)?.classList.add("correct")}$("#qScore").textContent=qs;$("#qNext").hidden=false}
$("#qNext").onclick=()=>{qi++;renderQuiz()};
function showResult(){$("#quiz-box")?.remove();$("#result").hidden=false;$("#finalScore").textContent=`${qs} / ${quiz.length}`;$("#qProgress").style.width="100%";$("#resultMessage").textContent=qs>=7?"Napakahusay! Handa ka nang maging Tagapangalaga ng Wika!":"Magaling! Balikan ang Wika Lab at Teksto Detective para mas lalo pang gumaling."}
$("#restart").onclick=()=>{qi=0;qs=0;$("#result").hidden=true;renderQuiz();document.querySelector(".quiz-box").scrollIntoView({behavior:"smooth"})}
renderQuiz();

// REFLECTION
$("#saveReflection").onclick=()=>{const v=$("#reflection").value.trim();if(!v){$("#savedMsg").textContent="Sumulat muna ng iyong sagot.";return}localStorage.setItem("teacherEdFil3Reflection",v);$("#savedMsg").textContent="Nai-save ang iyong sagot sa device na ito. ✓"}
const old=localStorage.getItem("teacherEdFil3Reflection");if(old)$("#reflection").value=old;
