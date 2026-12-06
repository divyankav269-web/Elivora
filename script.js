
document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".stat-card");

    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            const heading = card.querySelector("h3");

            if (heading) {
                const sectionName = heading.textContent;

                alert("Elivora Dashboard: " + sectionName);
            }

        });

    });

});
