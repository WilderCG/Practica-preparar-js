let edad = 40
let inscripcion = false
let cuotaPagada = true

function autorizarAcceso(edad, inscripcion, cuotaPagada) {
  if (edad < 18 || edad > 65) {
    console.log("Denegado")
    return false
  } else if (inscripcion === true && cuotaPagada === true) {
    console.log("Autorizado")
    return true
  } else {
    console.log("Denegado");
    return false
  }
}

let resultado = autorizarAcceso(edad, inscripcion, cuotaPagada)