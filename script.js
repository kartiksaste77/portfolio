// Typing Animation
const roles = ["Java Developer","Web Developer","Student"];
let roleIndex=0,charIndex=0;
const typingElement = document.querySelector(".typing");

function type() {
  if(charIndex<roles[roleIndex].length){
    typingElement.textContent=roles[roleIndex].substring(0,charIndex+1);
    charIndex++;
    setTimeout(type,100);
  }else{ setTimeout(erase,2000);}
}
function erase(){
  if(charIndex>0){
    typingElement.textContent=roles[roleIndex].substring(0,charIndex-1);
    charIndex--;
    setTimeout(erase,50);
  }else{
    roleIndex=(roleIndex+1)%roles.length;
    setTimeout(type,500);
  }
}
document.addEventListener("DOMContentLoaded",()=>{ if(roles.length) setTimeout(type,500); });

// Back to Top Button
const backToTop=document.getElementById("back-to-top");
window.addEventListener("scroll",()=>{
  backToTop.style.display=window.scrollY>200?"block":"none";
});
backToTop.addEventListener("click",()=>{ window.scrollTo({top:0,behavior:"smooth"}); });

// Contact Form Frontend Only
const contactForm=document.getElementById("contact-form");
const formStatus=document.getElementById("form-status");
contactForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=document.getElementById("name").value.trim();
  const email=document.getElementById("email").value.trim();
  const message=document.getElementById("message").value.trim();
  if(name && email && message){
    formStatus.textContent="Thank you! Your message has been sent.";
    formStatus.style.color="green";
    contactForm.reset();
  }else{
    formStatus.textContent="Please fill in all fields.";
    formStatus.style.color="red";
  }
});

// Animate Skill Bars
const skillFills=document.querySelectorAll(".skill-fill");
function animateSkills(){
  const triggerBottom=window.innerHeight*0.85;
  skillFills.forEach(fill=>{
    const skillTop=fill.getBoundingClientRect().top;
    if(skillTop<triggerBottom){ fill.style.width=fill.getAttribute("data-width"); }
  });
}
window.addEventListener("scroll",animateSkills);
window.addEventListener("load",animateSkills);
