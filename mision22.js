function Disco() {
  this.nombre = ""
}

let disco1 = new Disco()
disco1.nombre = "Hybrid Theory"
let disco2 = new Disco()
disco2.nombre = "Meteora"
let disco3 = new Disco()
disco3.nombre = "Minutes to Midnight"
let disco4 = new Disco()
disco4.nombre = "A Thousand Suns"

let discos = []

discos.push(disco1)
discos.push(disco2)
discos.push(disco3)
discos.push(disco4)

let intervalo = "1-3"

let partes = intervalo.split("-")

let inicio = Number(partes[0])
let fin = Number(partes[1])

let discosSeleccionados = discos.slice(inicio, fin)

for (let i = 0; i < discosSeleccionados.length; i++) {
  console.log(discosSeleccionados[i].nombre)
}
