function Punto2(){

  function calcularEdad(anioNacimiento){
    const anioActual = 2026;
    const edad = anioActual - anioNacimiento;
    return edad;
  }

  return(
    <div>

      <h2>Punto 2</h2>

      <p>Edad si nació en 2000: {calcularEdad(2000)} años</p>

      <p>Edad si nació en 1995: {calcularEdad(1995)} años</p>

      <p>Edad si nació en 2010: {calcularEdad(2010)} años</p>

    </div>
  )

}

export default Punto2

