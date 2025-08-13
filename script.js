let menu = document.querySelector('#menu-icon') ; 
let navbar = document.querySelector('.navbar') ; 

menu.onclick = () => {
    menu.classList.toggle('bx-x') ; 
    navbar.classList.toggle('active')
}

window.onscroll = () => {
    menu.classList.remove('bx-x') ; 
    navbar.classList.remove('active') ; 

}

const typed = new Typed('.multipl-text', {
    strings: ['Front end devoloper', 'games devoloper'],
    typeSpeed: 50,
});

const typed2 = new Typed('.multipl-textt', {
    strings: ['Front end devoloper', 'games devoloper'],
    typeSpeed: 50,
});

