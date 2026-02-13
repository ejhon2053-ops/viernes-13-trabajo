function Perfil({ nombre, edad, ciudad }){

  return(
    <div>

      <p>Nombre: {nombre}</p>

      <p>Edad: {edad}</p>

      <p>
        Ciudad: {ciudad ? ciudad : "Ciudad no registrada"}
      </p>

      <hr />

    </div>
  )

}

export default Perfil
