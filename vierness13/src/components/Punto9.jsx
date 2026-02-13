function Punto9(){

  const notificaciones = [
    "Tienes un nuevo mensaje",
    "Tu pedido fue enviado",
    "Nueva actualización disponible"
  ];

  const mostrarNotificaciones = true;

  return(
    <div>

      <h2>Punto 9</h2>

      {
        mostrarNotificaciones && notificaciones.length > 0 && (
          <ul>

            {notificaciones.map((notificacion, index) => (
              <li key={index}>
                {notificacion}
              </li>
            ))}

          </ul>
        )
      }

      {
        (!mostrarNotificaciones || notificaciones.length === 0) && (
          <p>No hay notificaciones</p>
        )
      }

    </div>
  )

}

export default Punto9
