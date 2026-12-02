let nombre = document.getElementById("usuario").value

function validarNombre(usuario) {
  if (usuario.trim() === "") {
    console.log("Usuario obligatorio")
    return false
  } else {
    console.log("Usuario válido")
    return true
  }
}

let resultado = validarNombre(nombre)