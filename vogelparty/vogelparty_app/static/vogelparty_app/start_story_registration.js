const registerbutton = document.getElementById("registerBtn");
const loginbutton = document.getElementById("loginBtn");
const submitButton = document.getElementById("submit");
const toucan_seite = document.getElementById("toucan_seite");
const toucan_vorne = document.getElementById("toucan_vorne");
const scroll = document.getElementById("chatbox");
const ast = document.getElementById("ast");
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
var i = 0
var beweget = 0


const introTexte = [
    "PSST! Keep it down. We don't want those damn pigeons to find us!",
    "You're standing in the middle of the jungle, in a spot no human was ever supposed to find.",
    "This summer, the world's finest birds are flying in for one night only.",
    "The flamingos have been practising standing on one leg all year.",
    "The owls asked who's coming. Twice.",
    "It's the birthday party of the year: The Great Migration.",
    "but who are you even?"
];

loginbutton.addEventListener("click", async () => {
    loginRegButtonHide()
    loginForm.style.visibility = "visible";
    loginForm.style.scale= 1
}, {once:true})

registerbutton.addEventListener("click", async () => {
    loginRegButtonHide()
    await loginRegButtonAktionen()
}, {once:true})


function loginRegButtonHide() {
    registerbutton.style.translate = "0 -100%";
    registerbutton.style.opacity = 0;
    loginbutton.style.translate = "0 -100%";
    loginbutton.style.opacity = 0
    registerbutton.style.pointerEvents = "none";
    loginbutton.style.pointerEvents ="none";
}

async function loginRegButtonAktionen() {
    ast.style.visibility = "visible"
    toucan_seite.style.visibility = "visible"

    while (i < 5) {
        await wait()
        i = i + 1;
    }

    toucan_seite.style.visibility = "hidden"
    toucan_vorne.style.visibility = "visible"
    scroll.style.visibility = "visible"
    scroll.style.translate = "100% 0"
    await typeTexts(introTexte)
    hideScroll()

}

submitButton.addEventListener("click", () => {

    scroll.style.visibility = "visible"
    registerForm.style.visibility = "hidden"

})

function moveToucan() {
    if(beweget <117) {
        beweget = beweget + 23;
        toucan_seite.style.translate = `-${beweget}% 0`;
    }
}

function wait() {
    return new Promise((fertig) => {
        setTimeout(() => {
            moveToucan()
            fertig()
        }, 500);
    });
}

function hideScroll() {
    scroll.style.visibility = "hidden"
    registerForm.style.visibility = "visible";
    registerForm.style.scale = 1;
}

function showScroll() {
    scroll.style.visibility = "visible"
}

