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

console.log(discos.length)
console.log(discos[0].nombre)
