const revealElements = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){
            el.classList.add("show");
        }
    });
});
const typingText = document.querySelector(".typing");

const words = [
    "Information Technology Student"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){
    let currentWord = words[wordIndex];
    let displayText;

    if(isDeleting){
        displayText = currentWord.substring(0,charIndex--);
    } else {
        displayText = currentWord.substring(0,charIndex++);
    }

    typingText.textContent = displayText;

    if(!isDeleting && charIndex === currentWord.length){
        isDeleting = true;
        setTimeout(typeEffect,1000);
        return;
    }

    if(isDeleting && charIndex === 0){
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();

        // set active menu
        navLinks.forEach(l => l.classList.remove("active"));
        this.classList.add("active");

        // tentukan target section
        let target = this.textContent.trim().toLowerCase();
        let targetId = "";

        if(target.includes("home")) targetId = ".home";
        if(target.includes("about")) targetId = "#about";
        if(target.includes("education")) targetId = "#education";
        if(target.includes("contact")) targetId = "#contact";

        const section = document.querySelector(targetId);

        if(section){
            section.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});



const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");

        if(a.textContent.toLowerCase().includes(current)){
            a.classList.add("active");
        }
    });
});

const toggler = document.querySelector(".nav-toggler");
const aside = document.querySelector(".aside");
const mainContent = document.querySelector(".main-content");

if(toggler){
    toggler.addEventListener("click", () => {
        aside.classList.toggle("open");
        mainContent.classList.toggle("open");
    });
}

window.addEventListener("scroll",()=>{
    let scrollTop = window.scrollY;
    let height = document.documentElement.scrollHeight - window.innerHeight;
    let progress = (scrollTop/height)*100;

    document.querySelector(".scroll-bar").style.width = progress + "%";
});
const overlay = document.querySelector(".overlay");

toggler.addEventListener("click",()=>{
    overlay.classList.toggle("show");
});

overlay.addEventListener("click",()=>{
    aside.classList.remove("open");
    overlay.classList.remove("show");
});

