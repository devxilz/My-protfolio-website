let menuIcone = document.querySelector('#menu-icon');
let navBar = document.querySelector('.navbar');

menuIcone.onclick = () => {
    menuIcone.classList.toggle('bx-x');
    navBar.classList.toggle('active');
}