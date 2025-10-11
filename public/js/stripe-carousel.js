// Initialise Carousel
const stripeCarousel = new Carousel(document.querySelector("#stripeCarousel"), {
    friction: 0.83,
    Dots: false,
    on: {
        change: (carousel, to) => {
            // Clear active elements
            document
                .querySelectorAll("#stripeCarousel .is-active, #stripeBar .is-active")
                .forEach((el) => {
                    el.classList.remove("is-active");
                });
            // Mark current elements as active
            document
                .querySelectorAll(
                    `#stripeCarousel [data-for="${to}"], #stripeBar [data-for="${to}"]`
                )
                .forEach((el) => {
                    el.classList.add("is-active");
                });
        },
    },
});
// Make links clickable
document.getElementById("stripeBar").addEventListener("click", (event) => {
    const index = event.target.dataset.for || -1;
    if (index > -1) {
        event.preventDefault();
        stripeCarousel.slideTo(index);
    }
});