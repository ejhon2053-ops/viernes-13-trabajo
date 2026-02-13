function Punto8(){

  const logueado = false;
  const rol = "user";

  return(
    <div>

      <h2>Punto 8</h2>

      <p>
        {
          !logueado
          ? "Inicie sesión"
          : rol === "admin"
            ? "Panel Admin"
            : rol === "user"
              ? "Panel Usuario"
              : "Rol no válido"
        }
      </p>

    </div>
  )

}

export default Punto8
