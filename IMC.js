function classificarIMC(imc){
    let classificacao = "";

    if(imc < 18.5 ){
        classificacao = "Abaixo do Peso";
    } else if (imc >= 18.5 && imc < 24.9) {
        classificacao = "Peso normal";
    } else if (imc >= 24.9 && imc < 29.9) {
        classificacao = "Sobrepeso";
    } else if (imc >= 30 && imc < 34.9) {
        classificacao = "Obesidade grau 1";
    } else if (imc >= 35 && imc < 39.9) {
        classificacao = "Obesidade grau 2";
    } else {
        classificacao = "Obesidade grau 3";
    }
    return classificacao;
}
function calcularIMC() {
    //Entrada de dados

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
 

    const imc = peso / (altura * altura);
    const classificacao = classificarIMC(imc);


    document.getElementById("resultado").innerHTML = 
        "Seu IMC é" + imc + " - " + classificacao;
}


