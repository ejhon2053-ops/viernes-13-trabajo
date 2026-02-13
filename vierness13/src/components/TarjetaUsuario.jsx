function TarjetaUsuario({ usuario, puedeVerDetalle }){

  const nombreMostrar = usuario.nombre || "Usuario sin nombre";

  return(
    <div>

      <p>Nombre: {nombreMostrar}</p>

      <p>Edad: {usuario.edad}</p>

      <p>Estado: {usuario.activo ? "Activo" : "Inactivo"}</p>

      {
        puedeVerDetalle(usuario) && (
          <button>Ver detalle</button>
        )
      }

      <hr />

    </div>
  )

}

export default TarjetaUsuario
