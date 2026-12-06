document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            const heading = card.querySelector("h3");

            if (heading) {
                alert("Welcome to " + heading.textContent + "!");
            }
        });
    });
});