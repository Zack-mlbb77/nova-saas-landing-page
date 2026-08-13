const monthlyBtn =
    document.getElementById("monthlyBtn");

const yearlyBtn =
    document.getElementById("yearlyBtn");

const prices =
    document.querySelectorAll("[data-monthly]");


function setBilling(type) {

    prices.forEach(price => {

        price.textContent =
            price.dataset[type];

    });


    if (type === "monthly") {

        monthlyBtn.classList.add("active");
        yearlyBtn.classList.remove("active");

    } else {

        yearlyBtn.classList.add("active");
        monthlyBtn.classList.remove("active");

    }

}


monthlyBtn.addEventListener(
    "click",
    () => setBilling("monthly")
);


yearlyBtn.addEventListener(
    "click",
    () => setBilling("yearly")
);