const fragen_container = document.querySelectorAll(".fragenContainer");


for (const frage of fragen_container) {
    frage.addEventListener("click",() => {

        let antwort = frage.closest(".faqEintrag").querySelector(".antwortContainer")

        if (!antwort.classList.contains("hidden")) {
            antwort.classList.toggle("grid-rows-[0fr]");
            antwort.classList.toggle("grid-rows-[1fr]");
        }

        else {
            antwort.classList.remove("hidden")
        }








    })
}

