document.addEventListener('DOMContentLoaded', () => {
    // Get the elements for the modal
    const heart = document.querySelector('.heart-seal');
    const modal = document.querySelector('.letter-modal');
    const closeBtn = document.querySelector('.close-btn');

    // When the heart is clicked, show the modal
    heart.addEventListener('click', () => {
        modal.classList.add('show');
    });

    // When the close button is clicked, hide the modal
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // Also hide the modal if the user clicks on the dark overlay
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });

    // The navigation to surprise.html is now handled by the <a> tag,
    // so no extra JavaScript is needed for that button!
});