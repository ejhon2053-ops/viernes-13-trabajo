import TarjetaUsuario from "./TarjetaUsuario"

function Punto10(){

  const usuarios = [
    { id: 1, nombre: "Jhon", edad: 25, activo: true },
    { id: 2, nombre: "Maria", edad: 17, activo: true },
    { id: 3, nombre: "", edad: 30, activo: true },
    { id: 4, nombre: "Carlos", edad: 15, activo: false }
  ];

  function puedeVerDetalle(usuario){
    return usuario.activo && usuario.edad >= 18;
  }

  return(
    <div>

      <h2>Punto 10</h2>

      {
        usuarios.map((usuario) => (
          <TarjetaUsuario
            key={usuario.id}
            usuario={usuario}
            puedeVerDetalle={puedeVerDetalle}
          />
        ))
      }

    </div>
  )

}

export default Punto10

