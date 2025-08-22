// Tenemos un li de productos

const productos = [
  { nombre: "Zapato negro", tipo: "zapato", color: "negro", img: "./taco-negro.jpg" },
  { nombre: "Zapato azul", tipo: "zapato", color: "azul", img: "./taco-azul.jpg" },
  { nombre: "Bota negra", tipo: "bota", color: "negro", img: "./bota-negra.jpg" },
  { nombre: "Bota azul", tipo: "bota", color: "azul", img: "./bota-azul.jpg" },
  { nombre: "Zapato rojo", tipo: "zapato", color: "rojo", img: "./zapato-rojo.jpg" }
]; //Agrege un ;

//Agrege las ; que hacen falta
//Se cambiaron los nombres de las variables para mayor legibilidad
const lista_prod = document.querySelector("#lista-de-productos"); //agrege el # y querySelector
const inputFiltro = document.querySelector('.input');
//Se agrega el boton de filtro al inicio
const btnFiltro = document.querySelector('.btn-filtro');


 //Cambie el nombre de las variables reemplazando li por lista_productos
 //y $i por inputFiltro

for (let i = 0; i < productos.length; i++) {
  var d = document.createElement("div");
  d.classList.add("producto");

  var ti = document.createElement("p");
  ti.classList.add("titulo");
  ti.textContent = productos[i].nombre;

  var imagen = document.createElement("img");
  imagen.setAttribute('src', productos[i].img);

  d.appendChild(ti);
  d.appendChild(imagen);

  lista_prod.appendChild(d);
}
//Comente esto porque no hay ninguna función
// displayProductos(productos);

btnFiltro.onclick = function () {
  while (lista_prod.firstChild) {
    lista_prod.removeChild(lista_prod.firstChild);
  }

  const texto = inputFiltro.value;
  console.log(texto);
  const productosFiltrados = filtrado(productos, texto);

  for (let i = 0; i < productosFiltrados.length; i++) {
    var d = document.createElement("div");
    d.classList.add("producto");

    var ti = document.createElement("p");
    ti.classList.add("titulo");
    ti.textContent = productosFiltrados[i].nombre;

    var imagen = document.createElement("img");
    imagen.setAttribute('src', productosFiltrados[i].img);

    d.appendChild(ti);
    d.appendChild(imagen);

    lista_prod.appendChild(d);
  }
}

const filtrado = (productos = [], texto) => {
  return productos.filter(item => item.tipo.includes(texto) || item.color.includes(texto));
}  