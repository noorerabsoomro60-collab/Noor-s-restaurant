document.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click", () => {
        item.style.boxShadow = "0 0 30px #d4af37";
        setTimeout(() => {
            item.style.boxShadow = "none";
        }, 600);
    });
});
