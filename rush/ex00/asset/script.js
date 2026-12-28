document.querySelectorAll(".close-ad").forEach((button) => {
    const AD_DELAY = (Math.floor(Math.random() * 80) + 30) * 100;

    button.addEventListener("click", () => {
        const ad = button.closest(".ad");
        ad.hidden = true;
        setTimeout(() => {
            ad.hidden = false;
        }, AD_DELAY);
    });
});