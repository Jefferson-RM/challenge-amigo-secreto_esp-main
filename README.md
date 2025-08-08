Amigo Secreto
Este es un pequeño proyecto en JavaScript que permite a los usuarios agregar nombres de amigos, mostrarlos en una lista y sortear aleatoriamente uno de ellos como "Amigo Secreto".

Funcionalidades
Agregar amigos: El usuario escribe un nombre y lo agrega a la lista.

Validación: No permite agregar nombres vacíos.

Mostrar lista: Muestra la lista actualizada de amigos en la página.

Sorteo aleatorio: Selecciona un amigo al azar y lo muestra como el ganador.

Cómo usar
Clona o descarga este repositorio.

Abre el archivo index.html en tu navegador.

Escribe el nombre de un amigo en el campo de texto y haz clic en Añadir.

Repite para agregar todos los amigos que quieras.

Cuando quieras, haz clic en Sortear amigo para ver quién fue seleccionado.

Archivos principales
index.html — Estructura del proyecto y elementos visuales.

app.js — Lógica en JavaScript para agregar amigos, mostrar la lista y sortear.

style.css — (Opcional) estilos para el proyecto

ejemplos:
let amigos = [];

function agregarAmigo() {
  let campo = document.getElementById("amigo");
  let nombre = campo.value;

  if (nombre.trim() === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  amigos.push(nombre);
  campo.value = "";
  mostrarLista();
}


Tecnologías usadas
HTML
CSS
JavaScript 

Autor
Jefferson Rosario Matos 
