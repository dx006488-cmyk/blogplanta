
//Seleciona os itens clicado
var menuItem = document.querySelectorAll('.item-menu')

function selectLink(){
    menuItem.forEach((item)=>
        item.classList.remove('ativo')
    )
    this.classList.add('ativo')
}

menuItem.forEach((item)=>
    item.addEventListener('click', selectLink)
)

//Expandir o menu

var btnExp = document.querySelector('#btn-exp')
var menuSide = document.querySelector('.menu-lateral')

btnExp.addEventListener('click', function(){
    menuSide.classList.toggle('expandir')
})
//slide
let slideAtual = 0;

function mostrarSlide(n) {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    if (n >= slides.length) slideAtual = 0;
    else if (n < 0) slideAtual = slides.length - 1;
    else slideAtual = n;

    slides.forEach(s => s.style.display = "none");
    dots.forEach(d => d.classList.remove("active"));

    slides[slideAtual].style.display = "block";
    dots[slideAtual].classList.add("active");
}

function mudarSlide(n) {
    mostrarSlide(n);
}

function autoPlay() {
    slideAtual++;
    mostrarSlide(slideAtual);
}

setInterval(autoPlay, 4000);

mostrarSlide(slideAtual);
