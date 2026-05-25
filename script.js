console.log("Portfolio Loaded");



document.addEventListener("DOMContentLoaded", () => {

    const snowContainer =
        document.querySelector(".snow-container");

    function createSnow(){

        const snow = document.createElement("div");

        snow.classList.add("snow");

        snow.style.left =
            Math.random() * 100 + "vw";

        snow.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        snow.style.opacity = Math.random();

        snowContainer.appendChild(snow);

        setTimeout(() => {
            snow.remove();
        }, 8000);
    }

    setInterval(createSnow, 200);

});