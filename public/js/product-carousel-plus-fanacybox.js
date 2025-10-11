/*
 * Carousel with integrated fancybox, plus thumbnails
 *
 *
 */
// Initialise Carousel, and set options
const mainCarousel = new Carousel(document.querySelector("#mainCarousel"), {
    Dots: false,
    infinite: false,
});

// Customize Fancybox
// the Carousel.change event:
// detect changes of the gallery item, and set the carousel position
// to the corresponding page
Fancybox.bind('[data-fancybox="gallery"]', {
    Carousel: {
        on: {
            change: (slide) => {
                mainCarousel.slideTo(mainCarousel.findPageForSlide(slide.page), {
                    friction: 0,
                });
            },
        },
    },
});