const buttons = document.querySelectorAll('.color-btn')
const body = document.querySelector("body")

buttons.forEach(function(button) {
    button.addEventListener('click', function(e) {
        if(e.target.id === "btn-coral") {
            body.style.backgroundColor = "#FF6B6B"; }
        else if(e.target.id === "btn-teal") {
            body.style.backgroundColor = "#4ECDC4"; }
        else if(e.target.id === "btn-lavender") {
            body.style.backgroundColor = "#A78BFA"; }
        else {
            body.style.backgroundColor = "#FBBF24"; }
    })
})