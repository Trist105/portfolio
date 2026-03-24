let mode = false;

function changerCouleur() {
    if (mode === false) {
        document.body.style.backgroundColor = "#222";
        document.body.style.color = "white";
        mode = true;
    } else {
        document.body.style.backgroundColor = "#f4f4f4";
        document.body.style.color = "black";
        mode = false;
    }
}