const socialLinks = document.querySelector(".social-links");
const shareButton = document.querySelector(".share-button");

shareButton.addEventListener("click", () => {
    socialLinks.classList.toggle("active");
})