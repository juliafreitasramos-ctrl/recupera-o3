
let grupo1 = 0;
let grupo2 = 0;
let grupo3 = 0;
let grupo4 = 0;

let acabou = false;

function sortear() {

    if (acabou == true) {
        return;
    }

    let numero = Math.floor(Math.random() * 4) + 1;

    if (numero == 1) {
        grupo1++;
    }

    if (numero == 2) {
        grupo2++;
    }

    if (numero == 3) {
        grupo3++;
    }

    if (numero == 4) {
        grupo4++;
    }

    document.getElementById("g1").innerHTML = grupo1;
    document.getElementById("g2").innerHTML = grupo2;
    document.getElementById("g3").innerHTML = grupo3;
    document.getElementById("g4").innerHTML = grupo4;

    if (grupo1 == 10 || grupo2 == 10 ||
        grupo3 == 10 || grupo4 == 10) {

        acabou = true;

        if (grupo1 == 10) {
            document.getElementById("resultado").innerHTML = "Grupo 1 venceu!";
        }

        if (grupo2 == 10) {
            document.getElementById("resultado").innerHTML = "Grupo 2 venceu!";
        }

        if (grupo3 == 10) {
            document.getElementById("resultado").innerHTML = "Grupo 3 venceu!";
        }

        if (grupo4 == 10) {
            document.getElementById("resultado").innerHTML = "Grupo 4 venceu!";
        }

    } else {
        document.getElementById("resultado").innerHTML = "Sorteio realizado!";
    }
}
