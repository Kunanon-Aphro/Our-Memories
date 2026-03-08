const photos = document.querySelectorAll(".photo");

window.addEventListener("scroll", () => {

photos.forEach(photo => {

const top = photo.getBoundingClientRect().top;
const trigger = window.innerHeight * 0.8;

if(top < trigger){

photo.classList.add("show");

}

});

});



/* lightbox */

const images = document.querySelectorAll(".photo img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");

images.forEach(img => {

img.addEventListener("click", () => {

lightbox.style.display = "flex";
lightboxImg.src = img.src;

});

});

lightbox.addEventListener("click", () => {

lightbox.style.display = "none";

});