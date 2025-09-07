let amigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }
    amigos.push(nombre);
    
    mostrarListaAmigos();
    
    input.value = "";
}
function mostrarListaAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; 

    for (let intentos = 0; intentos < amigos.length; intentos++) {
        const li = document.createElement("li");
        li.textContent = amigos[intentos];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    
    if (amigos.length === 0) {
        alert("No hay amigos para sortear. Agrega al menos uno.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);

    const amigoSorteado = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>${amigoSorteado} es tu amigo secreto </li>`;
}


