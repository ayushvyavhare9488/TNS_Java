const menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{navLinks.classList.toggle("show");menuToggle.textContent=navLinks.classList.contains("show")?"✕":"☰"});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("show");menuToggle.textContent="☰"}));

const sections=document.querySelectorAll("section"),navigationLinks=document.querySelectorAll(".nav-link");
window.addEventListener("scroll",()=>{let current="";sections.forEach(s=>{const top=s.offsetTop-120;if(scrollY>=top&&scrollY<top+s.clientHeight)current=s.id});navigationLinks.forEach(l=>{l.classList.toggle("active",l.getAttribute("href")==="#"+current)})});

const themeToggle=document.getElementById("themeToggle");
function applyTheme(theme){document.body.classList.toggle("dark",theme==="dark");themeToggle.textContent=theme==="dark"?"☀️":"🌙";localStorage.setItem("theme",theme)}
applyTheme(localStorage.getItem("theme")||"light");
themeToggle.addEventListener("click",()=>applyTheme(document.body.classList.contains("dark")?"light":"dark"));

const filterButtons=document.querySelectorAll(".filter-btn"),projectCards=document.querySelectorAll(".project-card");
filterButtons.forEach(button=>button.addEventListener("click",()=>{filterButtons.forEach(b=>b.classList.remove("active"));button.classList.add("active");const filter=button.dataset.filter;projectCards.forEach(card=>{const show=filter==="all"||card.dataset.category===filter;if(show){card.style.display="block";setTimeout(()=>{card.style.opacity="1";card.style.transform="translateY(0)"},30)}else{card.style.opacity="0";card.style.transform="translateY(20px)";setTimeout(()=>card.style.display="none",300)}})}));

const progressObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.style.width=e.target.dataset.progress+"%"}),{threshold:.5});
document.querySelectorAll(".progress-bar").forEach(b=>progressObserver.observe(b));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");revealObserver.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(e=>revealObserver.observe(e));

const form=document.getElementById("contactForm"),nameInput=document.getElementById("name"),emailInput=document.getElementById("email"),messageInput=document.getElementById("message");
form.addEventListener("submit",e=>{e.preventDefault();document.querySelectorAll(".error").forEach(x=>x.textContent="");const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,errors=[];if(nameInput.value.trim().length<3){document.getElementById("nameError").textContent="Name must contain at least 3 characters.";errors.push(1)}if(!email.test(emailInput.value.trim())){document.getElementById("emailError").textContent="Please enter a valid email address.";errors.push(1)}if(messageInput.value.trim().length<10){document.getElementById("messageError").textContent="Message must contain at least 10 characters.";errors.push(1)}const msg=document.getElementById("formMessage");if(!errors.length){msg.textContent="Message submitted successfully!";msg.style.color="#22c55e";form.reset()}else{msg.textContent=""}});

let visitorCount=parseInt(localStorage.getItem("visitorCount")||"0")+1;localStorage.setItem("visitorCount",visitorCount);document.getElementById("visitorCount").textContent=visitorCount;
document.getElementById("year").textContent=new Date().getFullYear();
