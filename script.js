function openLetter() {
    envelope.classList.toggle("open");
}

const envelope = document.querySelector(".envelope");

envelope.addEventListener("click", openLetter);


