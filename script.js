function classificarIMC(imc) {
  if (imc < 17) return { texto: "Cuidado, você está muito abaixo do peso!", img: "img/magrelo.webp" };
  if (imc < 18.5) return { texto: "Você está abaixo do peso!", img: "img/magro.webp" };
  if (imc < 25) return { texto: "Você está no peso ideal!", img: "img/ideal.webp" };
  if (imc < 30) return { texto: "Você está acima do peso!", img: "img/acima.webp" };
  return { texto: "Você está OBESO!", img: "img/obeso.webp" };
}

function calcular(event) {
  event.preventDefault();

  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const resultado = document.getElementById('resultado');
  const imagem = document.getElementById('imagem-estado');

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultado.innerHTML = "⚠️ Por favor, insira valores válidos.";
    imagem.style.display = "none";
    return;
  }

  const imc = peso / (altura * altura);
  const classificacao = classificarIMC(imc);

  resultado.innerHTML = `Seu IMC foi: ${imc.toFixed(2)}<br>${classificacao.texto}`;

  imagem.classList.remove("visivel");
  imagem.src = classificacao.img;
  imagem.style.display = "block";

  setTimeout(() => imagem.classList.add("visivel"), 10);
}
