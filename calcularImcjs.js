//Função para captar e calcular o IMC do HTML

function calcularIMC() {

    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    if (peso <= 0 || altura <= 0) {
        alert("Por favor, insira valores válidos.");
        return;
    }
    
    let imc = peso / (altura * altura)
    let imcFormatado = imc.toFixed(2)
    let classificacao;

    document.getElementById("resultadoIMC").textContent = `Seu IMC é de: ${imcFormatado}`;    

    //Verificação para EXIBIR a Classificação do IMC

    if (imc < 18.5) {
        classificacao = "Abaixo do peso normal";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Excesso de peso";
    } else if (imc < 35) {
        classificacao = "Obesidade classe I";
    } else if (imc < 40) {
        classificacao = "Obesidade classe II";
    } else {
        classificacao = "Obesidade classe III";
    }

    document.getElementById("classificacaoIMC").textContent = `${classificacao}`;
}