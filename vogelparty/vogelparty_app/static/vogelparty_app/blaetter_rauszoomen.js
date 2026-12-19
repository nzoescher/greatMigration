const blaetter = document.getElementById("blaetter");
const background = document.getElementById("background");
const knopf = document.getElementById("knopfContainer");

window.addEventListener("scroll", () => {
    const p = Math.min(window.scrollY / window.innerHeight, 1);

    blaetter.style.opacity = 1 - p;
    blaetter.style.scale = 1 + p * 1;
    blaetter.style.translate = `0 ${p * 100}%`;

    background.style.scale = 1 + p * 0.15;

    if (p >= 0.99){
        knopf.style.transition = "all 400ms 300ms";
        knopf.style.visibility = "visible";
        knopf.style.opacity = 1;
        document.documentElement.style.overflow = "hidden";
    }





});