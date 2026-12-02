let nombre = ""
function validarNombre(array) {
  if (array === "") {
    console.log("El nombre es obligatorio")
    return false
  } else {
    console.log("Nombre válido")
    return true
  }
}

validarNombre(nombre)
nombre = "Carlos"
validarNombre(nombre)