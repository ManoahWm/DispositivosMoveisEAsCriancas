
// Função de favoritar
function favoritar(botao) {
  if (botao.innerHTML == "🤍") {
    botao.innerHTML = "❤";
  } else {
    botao.innerHTML = "🤍";
  }
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    console.log("Site Crianças & Tech carregado!");
});