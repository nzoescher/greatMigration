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

function warte(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function verbindeFormular(boxId, danach, erfolgsText) {
    const box = document.getElementById(boxId);
    const formular = box.querySelector("form");
    const absendeKnopf = formular.querySelector("button[type=submit]");
    const knopfText = absendeKnopf.textContent;
    const fehlerFeld = formular.querySelector(".fehler");
    const erfolgFeld = formular.querySelector(".erfolg");

    function knopfZuruecksetzen() {
        absendeKnopf.disabled = false;
        absendeKnopf.textContent = knopfText;
    }

    formular.addEventListener("submit", async (event) => {
        event.preventDefault();
        fehlerFeld.textContent = "";
        absendeKnopf.disabled = true;
        absendeKnopf.textContent = "Flapping...";

        // Dauert es länger, bekommt der Gast eine zweite Rückmeldung
        const langsamTimer = setTimeout(() => {
            absendeKnopf.textContent = "Still flapping, almost there...";
        }, 3000);

        let daten;
        try {
            const antwort = await fetch(window.location.href, {
                method: "POST",
                headers: { "X-CSRFToken": csrfToken() },
                body: formularDaten(formular)
            });
            daten = await antwort.json();
        } catch (fehler) {
            clearTimeout(langsamTimer);
            fehlerFeld.textContent = "Something went wrong. Please reload the page and try again.";
            knopfZuruecksetzen();
            return;
        }

        clearTimeout(langsamTimer);

        if (daten.ok) {
            // Erst im Formular bestätigen, dann ausblenden
            if (erfolgFeld && erfolgsText) {
                erfolgFeld.textContent = erfolgsText(daten);
                erfolgFeld.classList.remove("hidden");
                absendeKnopf.textContent = "Success!";
                await warte(1500);
            }
            formularAusblenden(box);
            danach(daten);
        } else {
            const texte = Object.values(daten.fehler).flat().map((f) => f.message);
            fehlerFeld.textContent = texte.join("\n");
            knopfZuruecksetzen();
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
verbindeFormular("loginForm", storyGehtWeiter, (daten) => `Welcome back, ${daten.name}! Preparing for take-off...`);
verbindeFormular("birdForm", storyGehtWeiter);