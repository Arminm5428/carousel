const prevBtn = document.querySelector("#carousel-button-prev");
const nextBtn = document.querySelector("#carousel-button-next");
const slides = document.querySelectorAll(".carousel-item");

let slidePosition = 0;
const totalSlides = slides.length;


function moveToPrevSlide() {

    slides[slidePosition].classList.remove("carousel-item-visible");

    if (slidePosition === 0) {
        slidePosition = totalSlides -1
    } else {
        slidePosition--;
    }
    slides[slidePosition].classList.add("carousel-item-visible");
    // console.log(slidePosition)
}

function moveToNextSlide() {
    // console.log("next slide")
    slides[slidePosition].classList.remove("carousel-item-visible");

    if (slidePosition === totalSlides -1) {
        slidePosition = 0;
    } else {
        slidePosition++
    }
    slides[slidePosition].classList.add("carousel-item-visible");
    // console.log(slidePosition)
}


prevBtn.addEventListener("click", moveToPrevSlide)

nextBtn.addEventListener("click", moveToNextSlide)

prevBtn.addEventListener("mouseout", () => {
    prevBtn.blur();
})

nextBtn.addEventListener("mouseout", () => {
    nextBtn.blur();
})