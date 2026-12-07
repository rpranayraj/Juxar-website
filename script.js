// JUXAR website interactions

document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("menu-button");
    const navLinks = document.getElementById("nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    const sliderImage = document.getElementById("slider-image");
    const nextButton = document.getElementById("next-image");
    const previousButton = document.getElementById("previous-image");

    if (sliderImage && nextButton && previousButton) {
        const galleryImages = [
            "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=85",
            "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
        ];
        let currentImage = 0;

        nextButton.addEventListener("click", function () {
            currentImage = currentImage + 1;
            if (currentImage >= galleryImages.length) {
                currentImage = 0;
            }
            sliderImage.setAttribute("src", galleryImages[currentImage]);
        });

        previousButton.addEventListener("click", function () {
            currentImage = currentImage - 1;
            if (currentImage < 0) {
                currentImage = galleryImages.length - 1;
            }
            sliderImage.setAttribute("src", galleryImages[currentImage]);
        });
    }

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", function () {
            formMessage.innerText = "Your email application is opening. Please check the recipient address before publishing this website.";
        });
    }
});
