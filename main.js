const remove = document.querySelector(".remove");

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    const minus = card.querySelector(".minus");
    const plus = card.querySelector(".plus");
    const counter = card.querySelector(".counter");

    let count = 0;

    minus.disabled = true;

    minus.addEventListener("click", () => {
        if (count > 0) {
            count--;
            counter.textContent = count;
        }

        minus.disabled = count === 0;
    });

    plus.addEventListener("click", () => {
        count++;
        counter.textContent = count;

        minus.disabled = false;
    });
});
0