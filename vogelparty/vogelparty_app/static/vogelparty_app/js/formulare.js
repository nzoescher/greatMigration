function csrfToken() {
    const cookie = document.cookie.split("; ").find((c) => c.startsWith("csrftoken="));
    return cookie ? cookie.split("=")[1] : "";
}

function formularDaten(formular) {
    const daten = new FormData(formular);
    daten.set("csrfmiddlewaretoken", csrfToken());
    return daten;
}

function formularAusblenden(box) {
    box.style.transitionDuration = "300ms";
    box.style.scale = 0;
    box.style.pointerEvents = "none";
    setTimeout(() => { box.style.visibility = "hidden"; }, 300);
}

function formularEinblenden(box) {
    box.style.visibility = "visible";
    box.style.pointerEvents = "auto";
    box.style.scale = 1;
}

function verbindeFormular(boxId, danach) {
    const box = document.getElementById(boxId);
    const formular = box.querySelector("form");
    const absendeKnopf = formular.querySelector("button[type=submit]");
    const knopfText = absendeKnopf.textContent;

    formular.addEventListener("submit", async (event) => {
        event.preventDefault();
        absendeKnopf.disabled = true;
        absendeKnopf.textContent = "Flapping...";

        let daten;
        try {
            const antwort = await fetch(window.location.href, {
                method: "POST",
                headers: { "X-CSRFToken": csrfToken() },
                body: formularDaten(formular)
            });
            daten = await antwort.json();
        } catch (fehler) {
            formular.querySelector(".fehler").textContent = "Something went wrong. Please try again.";
            absendeKnopf.disabled = false;
            absendeKnopf.textContent = knopfText;
            return;
        }

        if (daten.ok) {
            formularAusblenden(box);
            danach(daten);
        } else {
            const texte = Object.values(daten.fehler).flat().map((f) => f.message);
            formular.querySelector(".fehler").textContent = texte.join("\n");
            absendeKnopf.disabled = false;
            absendeKnopf.textContent = knopfText;
        }
    });
}

async function frageNachVogel() {
    await waitTyping(300);
    showScroll();
    await typeTexts(["But who are you even?"]);
    hideScroll();
    formularEinblenden(document.getElementById("birdForm"));
}

async function storyGehtWeiter(daten) {
    await waitTyping(300);
    showScroll();
    await typeTexts([
        `Welcome to the flock, ${daten.name}!`,
        "Now act natural. And no bread."
    ]);

    await waitTyping(2500);
    window.location.href = "/main/";
}

verbindeFormular("registerForm", frageNachVogel);
verbindeFormular("loginForm", storyGehtWeiter);
verbindeFormular("birdForm", storyGehtWeiter);