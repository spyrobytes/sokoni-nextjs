/*
 * Script for marketplace trending vertical slide
 * Display corresponding product info when product thumbnail is clicked
 *
 * IIFE, so no pollution of global namespace, and for access restriction
 * within the enclosed lexical scope
 *
 */
(function () {
    const prdInfos = document.querySelectorAll('.product-description'),
        ambrolizee = document.querySelector('[data-link="slide1-2"]'),
        jfusion = document.querySelector('[data-link="slide3"]'),
        kiixgs = document.querySelector('[data-link="slide4-5"]'),
        thumbLinks = document.querySelectorAll('a[href^="#slide"]');

    thumbLinks.forEach(function (elem, index) {
        elem.addEventListener('click', function (event) {
            removeActiveClass(); // remove class 'is-active', if any
            if (elem.classList.contains('ambrolizee')) {
                toggleClass(ambrolizee);
            } else if (elem.classList.contains('jfusion')) {
                toggleClass(jfusion);
            } else if (elem.classList.contains('kiixgs')) {
                toggleClass(kiixgs)
            }
        }, false);
    });
    // need this b/cos native elem.classList.toggle() won't cut it
    let toggleClass = function (el) {
        if (el.classList.contains('is-active')) {
            el.classList.remove('is-active')
        } else {
            el.classList.add('is-active')
        }
    }
    let removeActiveClass = function () {
        prdInfos.forEach(function (elem) {
            elem.classList.remove('is-active');
        });
    };
})();