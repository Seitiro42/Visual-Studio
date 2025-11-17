function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);
  let resultado = document.getElementById("resultado");

  if (!peso || !altura || altura <= 0) {
    resultado.textContent = "⚠️ Insira valores válidos!";
    resultado.style.color = "red";
    return;
  }

  let imc = peso / (altura * altura);
  let classificacao = "";
  let cor = "#333";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
    cor = "#ff9800";
  } else if (imc < 24.9) {
    classificacao = "Peso normal";
    cor = "#4caf50";
  } else if (imc < 29.9) {
    classificacao = "Sobrepeso";
    cor = "#ffc107";
  } else if (imc < 34.9) {
    classificacao = "Obesidade grau I";
    cor = "#ff5722";
  } else if (imc < 39.9) {
    classificacao = "Obesidade grau II";
    cor = "#f44336";
  } else {
    classificacao = "Obesidade grau III (mórbida)";
    cor = "#b71c1c";
  }

  resultado.textContent = `Seu IMC é ${imc.toFixed(2)} (${classificacao})`;
  resultado.style.color = cor;
}
