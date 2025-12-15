const tabellone = document.getElementById("tabellone");
const bottoneEstrai = document.getElementById("estrai");
const numeriEstratti = [];
for (let i = 1; i <= 76; i++) {
  const cella = document.createElement("div");
  cella.className = "cella";
  cella.innerText = i;
  cella.id = "cella-" + i;

  tabellone.appendChild(cella);
}

bottoneEstrai.addEventListener("click", function () {
  if (numeriEstratti.length < 76) {
    let numero = Math.floor(Math.random() * 76) + 1;
    let valido = false;
    while (valido === false) {
      valido = true;

      for (let i = 0; i < numeriEstratti.length; i++) {
        if (numeriEstratti[i] === numero) {
          valido = false;
          numero = Math.floor(Math.random() * 76) + 1;
        }
      }
    }
    numeriEstratti[numeriEstratti.length] = numero;
    const cellaEstratta = document.getElementById("cella-" + numero);
    cellaEstratta.classList.add("estratto");
  }
});
