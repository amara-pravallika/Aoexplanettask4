const menu = document.querySelector("#menu");
const navbar = document.querySelector(".navbar");

menu.onclick = () => {
    navbar.classList.toggle("active");
};

// Active Navbar Link on Scroll
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
        }

    });

};

// Typing Animation
const words = [
    "Frontend Developer",
    "Java Programmer",
    "Python Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let typing = document.querySelector(".typing");

function typeEffect(){

    if(charIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,120);

    }
    else{

        setTimeout(eraseEffect,1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typing.textContent = words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseEffect,70);

    }
    else{

        wordIndex++;

        if(wordIndex >= words.length){
            wordIndex = 0;
        }

        setTimeout(typeEffect,300);

    }

}function readMore() {
    const more = document.getElementById("moreText");

    if (more.style.display === "none") {
        more.style.display = "block";
    } else {
        more.style.display = "none";
    }
}

typeEffect();