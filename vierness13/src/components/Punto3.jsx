function Punto3(){

  function mostrarEstado(activo){

    if(activo){
      return <span>Activo</span>
    }
    else{
      return <span>Inactivo</span>
    }

  }

  return(
    <div>

      <h2>Punto 3</h2>

      <p>
        Estado del usuario: {mostrarEstado(true)}
      </p>

    </div>
  )

}

export default Punto3
