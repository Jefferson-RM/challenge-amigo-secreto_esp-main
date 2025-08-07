// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Declaramos un array para guardar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo al array
function agregarAmigo() {
    // Capturamos el valor del campo de entrada
    let campo = document.getElementById("amigo");
    let nombre = campo.value;

    // Validamos que el campo no esté vacío
    if (nombre.trim() === "") {
        alert("Por favor, inserte un nombre.");
        return; // Salimos si está vacío
    }

    // Añadimos el nombre al array amigos usando push()
    amigos.push(nombre);

    // Limpiamos el campo de entrada para que pueda escribir otro nombre
    campo.value = "";

    // Actualizamos la lista visible en la página
    mostrarLista();
}

// Función para mostrar la lista de amigos en HTML
function mostrarLista() {
    // Obtenemos el elemento HTML donde se mostrará la lista
    let lista = document.getElementById("listaAmigos");

    // Limpiamos la lista antes de agregar nuevos elementos
    lista.innerHTML = "";

    // Recorremos el array amigos con un ciclo for
    for (let i = 0; i < amigos.length; i++) {
        // Creamos un elemento <li> para cada amigo
        let elemento = document.createElement("li");

        // Colocamos el nombre del amigo dentro del <li>
        elemento.textContent = amigos[i];

        // Agregamos el <li> a la lista en el HTML
        lista.appendChild(elemento);
    }
}

// Función para sortear un amigo aleatoriamente
function sortearAmigo() {
    // Validamos que haya al menos un amigo en el array
    if (amigos.length === 0) {
        alert("No hay amigos para sortear. Por favor, agregue nombres.");
        return;
    }

    // Generamos un índice aleatorio entre 0 y amigos.length - 1
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtenemos el nombre sorteado con ese índice
    let amigoSorteado = amigos[indiceAleatorio];

    // Mostramos el resultado en el elemento con id 'resultado'
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li> Amigo sorteado: <strong>${amigoSorteado}</strong></li>`;
}


