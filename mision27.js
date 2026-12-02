let nombre = "María"
let edad = 65

function comprobarDatos(nombre, edad) { 
  if (nombre.trim() === "" || nombre === "") {
    console.log("Nombre obligatorio")
    return false
  } else if (edad === "") {
    console.log("Edad obligatoria")
    return false
  } else if (isNaN(edad)) {
    console.log("Edad no numérica")
    return false
  } else if (edad < 18 || edad > 65) {
    console.log("Edad fuera del rango")
    return false
  } else {
    console.log("Inscripción válida")
    return true
  }
}

let resultado = comprobarDatos(nombre, edad)
  