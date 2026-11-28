function adicionarCaracter(caracter) {
    let visor = document.querySelector(".display");

    visor.value += caracter;
    console.log(visor);
}

function limparTela() {
    let visor = document.querySelector(".display");

    visor.value = "";
}

function calcular() {
    let visor = document.querySelector(".display");

    visor.value = eval(visor.value);
}

function invert() {
    let visor = document.querySelector(".display");

    visor.value *= -1;
}