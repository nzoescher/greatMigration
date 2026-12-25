const birdbutton = document.getElementById("button");
const birdHeader = document.getElementById("birdHeader")
const birdImage = document.getElementById("birdImage")

let voegel = [];

fetch('/static/vogelparty_app/voegel.json')
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(daten => {
        voegel = daten;
        console.log(voegel.length, "Vögel geladen");
    })
    .catch(error => console.error('Failed to fetch data:', error));

birdbutton.addEventListener("click", () => {
    if (voegel.length === 0) return;   // Daten noch nicht da

    const vogel = voegel[Math.floor(Math.random() * voegel.length)];
    birdHeader.textContent = vogel.titel
    birdImage.src = vogel.bild;
    birdImage.alt = vogel.titel;
    birdImage.classList.remove("hidden");


});