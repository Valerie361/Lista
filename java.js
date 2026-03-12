const lista = document.getElementById("lista")
const texto = document.getElementById("texto")
const boton = document.getElementById("boton")

function ejecutar() {
    if (texto.value === "") {
        alert("Error: no se puede agregar a la lista un valor vacío");
        return;
    } 
    else {
        const contenedor = document.createElement("div")
        contenedor.className= "elemento"
        lista.appendChild(contenedor)


        const newparrafo = document.createElement("p"); 
        newparrafo.textContent= texto.value
        contenedor.appendChild(newparrafo)


        const btneliminar = document.createElement("button")
        btneliminar.textContent="eliminar"
        contenedor.appendChild(btneliminar)
        // primero crear, luego buscar elemento, donde se agrega el elemento

        function eliminar(){
            contenedor.remove()
        // elimina contenedor
        }
        btneliminar.addEventListener("click",eliminar)
        // que al dar click al boton eliminar dentro del contenedor llama la funcion
    }
}
