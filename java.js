const lista = document.getElementById("lista")
const texto = document.getElementById("texto")
const boton = document.getElementById("boton")

function ejecutar() {
    if (texto.value === "") {
        alert("Error: no se puede agregar a la lista un valor vacío");
        return;
    } 
    else if (!isNaN(texto.value)) {
        alert("Error: no se pueden agregar números");
        return;
    } 
    else {
        const newparrafo = document.createElement("p");
        newparrafo.textContent = texto.value;

        alert(texto.value);

        lista.appendChild(newparrafo);
    }
}
function ejecutar2(){
    const contenedor = document.createElement("div")
    contenedor.className= "elemento"

    lista.appendChild(contenedor)

    const nuevoParrafo = document.createElement("P")
    nuevoParrafo.textContent = "hola mundo"
    contenedor.appendChild(nuevoParrafo)
}

function ejecutar3(){
    const valor = texto.value
    boton.innerText = valor
}
