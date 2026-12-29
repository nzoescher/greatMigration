const editButtons = document.querySelectorAll(".editCommentButton");

for (const editButton of editButtons) {
    editButton.addEventListener("click", () => {
        const kommentar = editButton.closest(".kommentarContainer");
        const text = kommentar.querySelector(".commentTextArea");
        const formular = kommentar.querySelector(".commentTextAreaNew");
        const save = kommentar.querySelector(".saveEditButton")
        const edit = kommentar.querySelector(".editCommentButton")
        const retract =  kommentar.querySelector(".retractButton")

        text.classList.toggle("hidden");
        formular.classList.toggle("hidden");
        save.classList.remove("hidden");
        edit.classList.toggle("hidden")
        retract.classList.toggle("hidden")
    });
}