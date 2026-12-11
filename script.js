
const buttons = document.querySelectorAll(".filters button");
const items = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentImages = [];
let currentIndex = 0;

// CATEGORY FILTER
buttons.forEach(button => {
    button.addEventListener("click", function() {

        const category = this.dataset.filter;

        buttons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        items.forEach(item => {
            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

// UPDATE VISIBLE IMAGES
function updateImages() {
    currentImages = Array.from(items).filter(
        item => item.style.display !== "none"
    );
}

// OPEN LIGHTBOX
function openLightbox(index) {
    currentIndex = index;

    lightboxImg.src =
        currentImages[currentIndex].querySelector("img").src;

    lightbox.classList.add("show");
}

// IMAGE CLICK
items.forEach(item => {
    item.addEventListener("click", () => {
        updateImages();

        currentIndex = currentImages.indexOf(item);

        openLightbox(currentIndex);
    });
});

// NEXT IMAGE
nextBtn.addEventListener("click", () => {
    currentIndex =
        (currentIndex + 1) % currentImages.length;

    openLightbox(currentIndex);
});

// PREVIOUS IMAGE
prevBtn.addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + currentImages.length) %
        currentImages.length;

    openLightbox(currentIndex);
});

// CLOSE BUTTON
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

// CLICK OUTSIDE IMAGE TO CLOSE
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }
});
