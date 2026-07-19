const slides = document.querySelectorAll(".slide");

let indice = 0;

function trocarSlide(){

    slides[indice].classList.remove("ativo");

    indice++;

    if(indice >= slides.length){
        indice = 0;
    }

    slides[indice].classList.add("ativo");

}

setInterval(trocarSlide,3000);