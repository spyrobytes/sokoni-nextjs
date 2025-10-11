/* // release candidate, feature-complete \\
 * =========================================
 * If you set showClass: false and hideClass:false, you will disable animation
 * of the content, but you will notice that the background and other interface
 * elements will still be animated (faded). If you want to disable all
 * animations completely, you also have set animated: false.
 *
 * changeLog
 * -- edited to show animation
 * -- added animation classes for
 *    showClass: animation to show gallery viewport
 *    hideClass: animation to hide gallery viewport
 * -- change navigation style from dots to chevron, <,>
 * -- change data panel position to right
 * -- Fancybox, with custom two-panel display, has problem binding image
 *    to data, when multiple galleries are placed on the same page.
 *    I found a workaround by using "module design pattern", using IIFE
 */
const galleries = ['[data-fancybox="gallery01"]', '[data-fancybox="gallery02"]',
               '[data-fancybox="gallery03"]', '[data-fancybox="gallery04"]'],
    dataIds = ["gallery-data01", "gallery-data02", "gallery-data03", "gallery-data04"];

/* ===========================================================================*/
// using module design pattern
const quickView = (gallery,dataId) => ((cGallery,cDataId) => {
    let gallery = cGallery,
        dataId = cDataId;
    // console.log(`${gallery} ${dataId}`); // debug
    Fancybox.bind(gallery, {
        animated: true,
        showClass: 'fancybox-zoomIn', // when showing gallery viewbox
        hideClass: 'fancybox-zoomOut', // when exiting gallery viewbox

        closeButton: "top",
        dragToClose: false,
        infinite: false, // do not loop slide

        Image: {
            zoom: false,
            fit: "cover", // ||"contain"
        },

        Toolbar: false,
        Thumbs: false,
        // what to do when click on the backdrop
        click: function () {
            //do epic stuffs
        },

        Carousel: {
            // navigation: dots or chevron
            // we're using chevron, <, >
            Navigation: true,
            Dots: false,
        },

        on: { // click event listener
            initLayout: (fancybox, slide) => {
                // Create main container for left panel and Fancybox carousel
                const $mainPanel = document.createElement("div");
                $mainPanel.classList.add("fancybox__main-panel"); //fancybox__main-panel

                // Create left panel
                const $leftPanel = document.createElement("div");
                $leftPanel.classList.add("fancybox__left-panel");
                $leftPanel.innerHTML = document.getElementById(dataId).innerHTML;
                // only have to switch the order if you want the gallery data
                // i.e info, to be on the right side. This is what I did here
                //$mainPanel.appendChild($leftPanel);
                $mainPanel.appendChild(fancybox.$carousel);
                $mainPanel.appendChild($leftPanel);

                fancybox.$backdrop.after($mainPanel);
            },
        },
    });
})(gallery,dataId);

// light, camera, action!
/*
quickView(galleries[0], dataIds[0]);
quickView(galleries[1], dataIds[1]);
quickView(galleries[2], dataIds[2]);
quickView(galleries[3], dataIds[3]);
*/
// DRY: more programmatic
galleries.forEach(function (elem, index) {
    quickView(elem, dataIds[index])
});