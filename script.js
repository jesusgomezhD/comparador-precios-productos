/*CONECTO JS COnLASCAJAS o ETIQUETAS DE HTMLennDOM(En JS les doy nombres para JS)*/
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("resultsContainer");

/*CREAMOS EL ARRAY DE OBJETOS SIMULANDO 
LA BUSQUEDA DE ESTOS ATREVES DE UNA API*/
// ================================================
// 2 - ARRAY DE OBJETOS PARA SIMULAR DATOS
// ================================================

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 },
  { id: 4, name: "Monitor", price: 200 },
];

/*FUNCIONES PARA RENDERIZAR LOS PRODUCTOS QUE LLEGAN A LA
 CAJA RESULTADOS Y QUE DESPUES SE VAN LIMPIANDO Y CAMBIANDO 
 POR LORS OTROS PRODUCTOS QUE LLEGAN EN UNA NUEVA BUSQUEDA*/

/*limpieza en el ciclo de busqueda en la 
 caja o contenedor del los resultados*/
function renderProducts(list) {
  resultsContainer.innerHTML = "";

  if (list.length === 0) {
    showMessage("No products found");
    return;
  }

  //ESTE FOREACH PARA RECORRER EL ARRAY(LISTA CON VARIOS OBJETOS)
  list.forEach((item) /*aca como list*/ => {
    const card = document.createElement("div");
    //crea div para el producto

    card.classList.add("product-card");
    //Se agrega una clase Css para la lista

    //AHORA VAMOS INSERTAR BLOQUES HTML DINAMICOS

    //asignamos contenido HTML al div "card" asi:
    card.innerHTML = `
    <h3>${item.name} </h3> 
    <p>${item.price} </p> `;

    //En <h3> inseta dinamicamente el nombre del producto en div "card"
    //En <p> amicamente el precio del producto en div "card "

    resultsContainer.appendChild(card); //muestrelo en la pantalla
    //agrega targeta a contenedor libre proyectado
  });

  //ACA TERMINA EL RECORREDOR FOR EACH => DEL ARRAY
} //ACA TERMINA LA FUNCION =>: renderProducts(list)

function showMessage(msg) {
  resultsContainer.innerHTML = `<p class="message">${msg} </p>`; // esto significa Muestre un mensaje en la pantalla
} //LLAVE FINAL FUNCION SHOWMESSAGE

// ================================================
// 4 - EVENTO DEL BOTÓN DE BÚSQUEDA
// ================================================
searchButton.addEventListener("click", () => {
  const query = searchInput.value.trim(); //obtiene texto del input

  if (query === "") {
    showMessage("Please enter a product");
    return;
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  ); //filtra productos

  renderProducts(filteredProducts); //muestre los productos en la pantalla
});
