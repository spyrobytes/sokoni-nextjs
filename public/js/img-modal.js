/* event image modal
 * =======================================================*/
(function () {
    // Get the modal
    let modal = document.getElementById("imgModal");
    let modalContent = document.querySelector('.img__modal-content');

    // Get the image and insert it inside the modal - use its "alt"
    // text as a caption
    let targetImg = document.getElementById("imgZoom");
    let modalImg = document.getElementById("img01");
    let captionText = document.getElementById("imgModalCaption");

    targetImg.addEventListener('click', function(e) {
        modal.style.display = "block";
        modalImg.src = this.src;
        captionText.innerHTML = this.alt;
    }, false);

    // Get the <span> element that closes the modal
    let span = document.getElementsByClassName("close")[0];

    // When the user clicks on <span> (x), close the modal
    span.addEventListener('click', () => {
        modal.style.display = "none";
    }, false);

    // clicking on the zoomed image also closes the modal
    modalContent.addEventListener('click', () => {
        modal.style.display = "none";
    }, false);
})();