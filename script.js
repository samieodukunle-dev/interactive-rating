let ratingButtons = document.querySelectorAll(".rating-btn");
let selectedRating = null;

ratingButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        ratingButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedRating = btn.innerText;
    });
});

document.querySelector(".submit").addEventListener("click", () => {
    if (!selectedRating) {
        alert("Please select a rating before submitting.");
        return;
    }

    alert("You selected rating: " + selectedRating);
});
