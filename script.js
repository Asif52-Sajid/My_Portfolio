let menu = document.querySelector('#menu-icon');
let navber = document.querySelector('.navber');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navber.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navber.classList.remove('active');
}

const typed = new Typed('.multiple-text', {
    strings: ['Web Developer','Frontend Developer','Backend Developer','UI/UX Designer'],
    typeSpeed: 50,
    backSpeed: 60,
    loop: true,
});