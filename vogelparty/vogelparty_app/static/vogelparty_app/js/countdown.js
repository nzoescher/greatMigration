const tageCont = document.getElementById("tage")
const stundenCont = document.getElementById("stunden")
const minutenCont = document.getElementById("minuten")
const sekundenCont = document.getElementById("sekunden")

const enddatum = new Date(2027,7,24, 18,0,0)
let aktuellesDatum
let remain

main()


async function main() {
    while(1){
        await wait()
        differenzBerechnen()
    }
}

async function differenzBerechnen() {
    aktuellesDatum = Date.now()

    let differenz = enddatum - aktuellesDatum
    remain = new Date(differenz)
    const tage = Math.floor(remain / 86400000)
    const stunden = Math.floor(remain / 3600000) % 24
    const minuten = Math.floor(remain/60000) %60
    const sekunden = Math.floor(remain/1000) % 60

    tageCont.textContent = tage +""
    stundenCont.textContent = stunden +""
    minutenCont.textContent = minuten +""
    sekundenCont.textContent = sekunden +""



}

function wait() {
    return new Promise((fertig) => setTimeout(fertig, 1000));
}