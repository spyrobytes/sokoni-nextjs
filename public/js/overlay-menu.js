/**
 * Script for overlay menu
 * ChangeLog
 * -- removed dependency on jQuery
 * -- removed cursor tracking
 * -- added click event for menu-item
 * -- more code cleanup
 */

"use strict";

//Navigation
(function () {
    let body,
        menu,
        menuItems;

    let init = function init() {
        body = document.querySelector('body');
        menu = document.querySelector('.menu-icon');
        /*menuItems = document.querySelectorAll('.nav__list-item');*/
        addClickListeners();
    };
    // add click event listener
    // activate menu item on click
    // switch menu-icon states open/close
    let addClickListeners = function() {
        menu.addEventListener('click', function () {
            return body.classList.toggle('nav-active');
        }, false);
    };
    init();

    // when a menu item is clicked,
    // -- restore menu item to open-state
    // -- deactivate menu overlay
    // achieve all these by removing the 'nav-active' from body class list
    menuItems = document.querySelectorAll('.nav__list-item');
    menuItems.forEach(function (elem) {
        elem.addEventListener('click', function(event) {
            //console.log(`${this} has been clicked`); // debug
            body.classList.remove('nav-active');
        })
    }, false);

})();
