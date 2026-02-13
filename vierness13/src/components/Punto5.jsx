function Punto5(){

  const productos = [
    { id: 1, nombre: "Laptop", precio: 2500, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 80, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 150, stock: 10 }
  ];

  return(
    <div>

      <h2>Punto 5</h2>

      {productos.map((producto) => (

        <div key={producto.id}>

          <p>Nombre: {producto.nombre}</p>

          <p>Precio: ${producto.precio}</p>

          <p>
            Estado: {producto.stock > 0 ? "Disponible" : "Agotado"}
          </p>

          <hr />

        </div>

      ))}

    </div>
  )

}

export default Punto5

