const editButtons = document.querySelectorAll(".editCommentButton");

for (const editButton of editButtons) {
    const kommentar = editButton.closest(".kommentarContainer");
    const text = kommentar.querySelector(".commentTextArea");
    const formular = kommentar.querySelector(".commentTextAreaNew");
    const knoepfe = kommentar.querySelector(".commentButtons");
    const abbrechen = kommentar.querySelector(".cancelEditButton");

    function umschalten() {
        text.classList.toggle("hidden");
        formular.classList.toggle("hidden");
        knoepfe.classList.toggle("hidden");
    }

    editButton.addEventListener("click", umschalten);
    abbrechen.addEventListener("click", umschalten);
}
