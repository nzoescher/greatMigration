const fragen = document.querySelectorAll(".frage");

for (const frage of fragen) {
    frage.addEventListener("click", () => {
        const eintrag = frage.closest(".faqEintrag");
        const antwort = eintrag.querySelector(".antwortContainer");
        const pfeil = eintrag.querySelector(".pfeil");

        antwort.classList.toggle("grid-rows-[0fr]");
        antwort.classList.toggle("grid-rows-[1fr]");
        pfeil.classList.toggle("rotate-45");
        pfeil.classList.toggle("bg-[#e07a2e]");
        pfeil.classList.toggle("text-[#f8f1de]");
    });
}