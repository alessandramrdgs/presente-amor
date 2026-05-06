let etapa = 0;

// 💖 corações flutuando
setInterval(() => {
  const coracao = document.createElement("div");
  coracao.innerHTML = "❤️";
  coracao.classList.add("coracao");

  coracao.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 5000);
}, 600);

// 🎯 controle das etapas
function proximoNivel() {
  const app = document.getElementById("app");
  etapa++;

  // ETAPA 1
  if (etapa === 1) {
    app.innerHTML = `
      <h2>Lembra desse momento? ❤️</h2>
      <img src="foto1.jpg">
      <button onclick="proximoNivel()">Continuar</button>
    `;
  }

  // ETAPA 2
  else if (etapa === 2) {
    app.innerHTML = `
      <h2>O que você considera mais lindo em nós?</h2>
      <button onclick="proximoNivel()">Parceria</button>
      <button onclick="proximoNivel()">Nosso carinho um com o outro </button>
    `;
  }

  // ETAPA 3
  else if (etapa === 3) {
    document.getElementById("musica").play();
    app.innerHTML = `
      <h2>Um pouco de nós... 💕</h2>
      <img id="slide" src="foto1.jpg">
      <button onclick="proximoNivel()">Continuar</button>
    `;
    iniciarSlideshow();
  }

  // ETAPA 4 (envelope/carta)
  else if (etapa === 4) {
    app.innerHTML = `
      <div class="envelope" onclick="abrirCarta()">
        <div class="tampa"></div>
        <div class="carta">
          <p>
            Feliz Aniversário Meu amor❤️<br><br>
            Obrigada por tudo, sou grata de te ter na minha vida. Você é muito importante para mim, aprendo e evoluo ao seu lado. <br><br>
           Cada momento ao seu lado são especiais. Que nesse dia você aproveite muito mais um ciclo se iniciando na sua vida, torço que essa fase 
           venha repleta de novas conquistas e muitas felicidades. Vou estar ao seu lado.
            
          </p>
        </div>
      </div>
      <p>Clica no envelope 💌</p>
    `;
  }
}

// 📸 slideshow
function iniciarSlideshow() {
  const fotos = [
  "foto1.jpg",
  "foto2.jpg",
  "foto3.jpg",
  "foto4.jpg",
  "foto5.jpg",
  "foto6.jpg"
];

  let i = 0;

  setInterval(() => {
    i = (i + 1) % fotos.length;
    document.getElementById("slide").src = fotos[i];
  }, 2000);
}

// Abrir carta
function abrirCarta() {
  const envelope = document.querySelector(".envelope");
  envelope.classList.add("aberto");
}
