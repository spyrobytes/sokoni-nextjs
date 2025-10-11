/* Main script for the site
 *============================================================================*/

/* Onscreen Animation
 * Using the OnScreen JS library to track when tagged element
 * enter/exit the viewport. The strategy is very simple: target
 * elements are tagged with "in-view" class, then we toggle class
 * "ready-to-animate" when element enters/exit the viewport. The class
 * "ready-to-animate" would contain your animation logics.
 */
let os = new OnScreen({
    tolerance: 50,
    debounce: 100,
    container: window
});
// target enters viewport
os.on('enter', '.in-view', (element, event) => {
        element.classList.add('ready-to-animate');
    }
);
// Do something else when an element leaves the viewport
os.on('leave', '.in-view', (element, event) => {
    element.classList.remove('ready-to-animate');
});

//======= Market carousel =====\\
let target = document.querySelector('.front-page-carousel');
let trigger = document.querySelector('.features-action > a');

// pause animation when the mouse hover on the call-to-action
// button
trigger.addEventListener('mouseenter', function (e) {
    target.classList.toggle('pause-animation');
}, false);
trigger.addEventListener('mouseleave', function (e) {
    target.classList.toggle('pause-animation');
}, false);
