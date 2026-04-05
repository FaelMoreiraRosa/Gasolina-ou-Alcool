function calcularPreco() {
    let alcool = document.getElementById("alcoolprice").value;
    let gasolina = document.getElementById("gasolinaprice").value;

    alcool = Number(alcool);
    gasolina = Number(gasolina);

    let calc = alcool / gasolina;

    if (calc >= 0.7) {
        document.getElementById("resultado").innerText = "Melhor usar gasolina Resultado: " + calc.toFixed(2);
    } else {
        document.getElementById("resultado").innerText = "Melhor usar álcool Resultado: " + calc.toFixed(2);
    }


    if (alcool == "") {
        alert("Digite um valor para o Álcool")
    } else if (gasolina == "") {
        alert("Digite um valor para o Gasolina")
    }


}

