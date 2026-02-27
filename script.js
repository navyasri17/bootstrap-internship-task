document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Trigger Bootstrap Modal
            const myModal = new bootstrap.Modal(document.getElementById('successModal'));
            myModal.show();
            contactForm.reset();
        });
    }
});