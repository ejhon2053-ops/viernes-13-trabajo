function Estado(props){

  if(props.activo){
    return <p>Usuario Activo</p>
  }
  else{
    return <p>Usuario Inactivo</p>
  }

}

export default Estado
