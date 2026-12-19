function verbindeFormular(boxId) {
    const box = document.getElementById(boxId);
    const formular = box.querySelector("form");
    const absendeKnopf = formular.querySelector("button[type=submit]");
    const knopfText = absendeKnopf.textContent;

    formular.addEventListener("submit", async (event) => {
        event.preventDefault();
        absendeKnopf.disabled = true;
        absendeKnopf.textContent = "Flapping...";

        const antwort = await fetch(window.location.href, {
            method: "POST",
            body: new FormData(formular)
        });
        const daten = await antwort.json();

        if (daten.ok) {
            box.style.transitionDuration = "300ms";
            box.style.scale = 0;
            storyGehtWeiter(daten);
        } else {
            const texte = Object.values(daten.fehler).flat().map((f) => f.message);
            formular.querySelector(".fehler").textContent = texte.join("\n");
            absendeKnopf.disabled = false;
            absendeKnopf.textContent = knopfText;
        }
    });
}

async function storyGehtWeiter(daten) {
    showScroll();
    await typeTexts([
        `Welcome to the flock, ${daten.name}!`,
        "Now act natural. And no bread."
    ]);

    await waitTyping(2500)
    window.location.href = "/main/";
}

verbindeFormular("registerForm");
verbindeFormular("loginForm");