function validadEdad(edad) {
  
  if (isNaN(edad)) {
    console.log("La edad debe ser numérica")
    return false
  } else if (edad < 0 || edad > 105) {
    console.log("Edad fuera del rango")
    return false
  } else {
    console.log("Edad válida")
    return true
  }
}

let edad = 106
resultado = validadEdad(edad)