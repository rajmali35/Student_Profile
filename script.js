document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('show-message');
    const message = document.getElementById('profile-message');

    button.addEventListener('click', function () {
        message.textContent = 'Keep learning! Raj is working toward a bright future.';
    });
});
