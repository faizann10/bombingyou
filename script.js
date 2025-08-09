const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const no = document.getElementById("no");
const iYes = document.getElementById("initial-yes");
const iNo = document.getElementById("initial-no");
const iTitle = document.getElementById("i-title");

const questions = ["Are you a sunflower? 🌻💛", "Are you gun? 🔫",
    "Are you a light switch? 🎛️",
    "Are you a lighthouse? 💡🏠",
    ];
const answers = ["Then why do you shine like the Sun and dress like a flower 🥰 (you look like a rose btw 🌹)",
    "Because everytime i see you i wanna shoot my shot ☄️",
    "Because you light up my world 💡",
    "Because your smile guides me whenever i get lost in your eyes "];
let another = false;
let index = 0;

iYes.addEventListener('click', () => {
    iYes.style.display = 'none';
    iNo.style.display = 'none';
    iTitle.style.display = 'none';
    line1.style.display = 'inline-block';
    no.style.display = 'block';
})
no.addEventListener("click", () => {
    if(another === true) {
        line2.style.display = 'none';
        line1.innerHTML = questions[index];
        no.innerHTML = "no 😡";
        another = false;
    } else {
        line2.innerHTML = answers[index++];
        line2.style.display = 'block';
        no.innerHTML = "another one pls 🥰";
        another = true;
    }
})