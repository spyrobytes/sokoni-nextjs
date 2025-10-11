/*
 * Fancybox Single slides
 */

Fancybox.bind('[data-fancybox="single"]', {
    groupAttr: false,
    Image: {
        //zoom: false,
        fit: "contain", // || cover || contain-w
    },
    Panzoom: {
        zoomFriction: 0.7,
        maxScale: function () {
            return 5;
        },
    },
});

 // panzoom setting: custom zoom scale and animation speed
/*
Fancybox.bind("[data-fancybox]", {
    Image: {
        Panzoom: {
            zoomFriction: 0.7,
            maxScale: function () {
                return 5;
            },
        },
    },
    on: {
        initLayout: (fancybox, slide) => {

        }
    },
}); */
