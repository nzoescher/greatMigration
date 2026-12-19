const linker_pfeil = document.getElementById("pfeilLinks")
const rechter_pfeil = document.getElementById("pfeilRechts")
const carousel = document.getElementById("carousel")
const istHandy = window.matchMedia("(max-width: 767px)").matches;
const artikelZahl = document.getElementById("artikelnummer")

const gesamt = carousel.scrollWidth /carousel.offsetWidth
artikelZahl.textContent = 1 + "/" + gesamt


if (istHandy) {
    carousel.addEventListener("scroll", () => {
        rechter_pfeil.style.visibility = "hidden"
        rechter_pfeil.style.animation = "none"
    }, { once: true })
}

rechter_pfeil.addEventListener("click", () => {
    carousel.scrollBy({
        left: carousel.clientWidth,
        behavior: "smooth",
    });
})

linker_pfeil.addEventListener("click", () => {
    carousel.scrollBy({
        left: carousel.clientWidth *-1,
        behavior: "smooth",
    });

})

carousel.addEventListener("scroll", () => {
    let aktuelleSeite
    aktuelleSeite =(carousel.scrollLeft / carousel.offsetWidth +1).toFixed(0)
    artikelZahl.textContent = aktuelleSeite + "/" + gesamt

});