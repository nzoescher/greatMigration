textfeldComment = document.getElementById("textfeldComment")
anzahl = document.getElementById("anzahl")


textfeldComment.addEventListener("input", () => {

    anzahl.textContent = textfeldComment.value.length + "/" + "500"

})