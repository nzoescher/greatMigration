const erste_zeile = document.getElementById("erste_zeile");

const wartezeit_typewrite = 50
const wartezeit_zeile = 2000

// tippt einen einzelnen Text
async function typeText(text) {
    erste_zeile.textContent = "";
    for (const zeichen of text) {
        erste_zeile.textContent += zeichen;
        await waitTyping(wartezeit_typewrite)
    }
}

// tippt mehrere Texte nacheinander
async function typeTexts(texte) {
    for (const text of texte) {
        await typeText(text)
        await waitTyping(wartezeit_zeile)
    }
}

function waitTyping(wartezeit) {
    return new Promise((fertig) => setTimeout(fertig, wartezeit));
}