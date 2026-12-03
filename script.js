const openButton=document.getElementById("openLetter");
const envelopeArea=document.getElementById("envelopeArea");
const letterWrap=document.getElementById("letterWrap");
const letterBody=document.getElementById("letterBody");
let hasOpened=false;
function revealParagraphs(){[...letterBody.querySelectorAll("p")].forEach((p,i)=>{p.classList.remove("visible");setTimeout(()=>p.classList.add("visible"),450+i*420)})}
function openLetter(){if(hasOpened)return;hasOpened=true;envelopeArea.classList.add("opening");document.getElementById("hint").textContent="Una carta escrita especialmente para ti...";setTimeout(()=>{envelopeArea.classList.add("hide");letterWrap.classList.add("show");letterWrap.setAttribute("aria-hidden","false");revealParagraphs();window.scrollTo({top:0,behavior:"smooth"})},1050)}
openButton.addEventListener("click",openLetter);
document.getElementById("replay").addEventListener("click",()=>{letterWrap.classList.remove("show");letterWrap.setAttribute("aria-hidden","true");envelopeArea.classList.remove("hide","opening");document.getElementById("hint").textContent="Toca el sobre para abrir tu carta otra vez";hasOpened=false;letterBody.querySelectorAll("p").forEach(p=>p.classList.remove("visible"));window.scrollTo({top:0,behavior:"smooth"})});
const petals=document.getElementById("petals"),symbols=["♡","♥","✿","·"];
function createPetal(){const p=document.createElement("span");p.className="petal";p.textContent=symbols[Math.floor(Math.random()*symbols.length)];p.style.left=Math.random()*100+"vw";p.style.fontSize=10+Math.random()*14+"px";p.style.setProperty("--drift",Math.random()*180-90+"px");p.style.animationDuration=7+Math.random()*7+"s";petals.appendChild(p);setTimeout(()=>p.remove(),14500)}
setInterval(createPetal,650);