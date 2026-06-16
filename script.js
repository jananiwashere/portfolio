const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", () => {
        card.style.transform =
        "translateY(-6px)";
    });

});