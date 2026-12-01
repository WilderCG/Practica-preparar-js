function Disco() {
  this.nombre = ""
}

let disco1 = new Disco()
disco1.nombre = "Hybrid Theory"
let disco2 = new Disco()
disco2.nombre = "Meteora"

let discos = []

discos.push(disco1)
discos.push(disco2)

let opcion = 2

if (opcion === 1) {
  console.log("Actualmente hay " + discos.length + " discos.");
} else if (opcion === 2) {
  for (let i = 0; i < discos.length; i++) {
    console.log(discos[i].nombre)
  }
} else if (opcion === 3) {
  console.log("Opción no implementada")
} else {
  console.log("Opción incorrecta")
}