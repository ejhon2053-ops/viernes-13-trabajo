function Punto4(){

  const productos = [
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 80 },
    { id: 3, nombre: "Teclado", precio: 150 }
  ];

  return(
    <div>

      <h2>Punto 4</h2>

      {productos.map((producto) => (

        <div key={producto.id}>

          <p>ID: {producto.id}</p>

          <p>Nombre: {producto.nombre}</p>

          <p>Precio: ${producto.precio}</p>

          <hr />

        </div>

      ))}

    </div>
  )

}

export default Punto4
