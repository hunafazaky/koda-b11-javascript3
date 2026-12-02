// konversi suhu celcius menggunakan array dan objek fahrenheit, reamur, kelvin

const suhu = 32
const satuan = "R"

let konversi = null

if (satuan === "C") {
  konversi = {
    fahrenheit: (suhu * 9/5) + 32,
    reamur: suhu * 4/5,
    kelvin: suhu + 273.15,
  }
  console.log(`${suhu} °C = ${konversi.fahrenheit} °F / ${konversi.reamur} °R / ${konversi.kelvin} K`)
} else if (satuan === "F") {
  konversi = {
    celcius: (suhu - 32) * 5/9,
    reamur: (suhu - 32) * 4/9,
    kelvin: (suhu - 32) + 273.15,
  }
  console.log(`${suhu} °F = ${konversi.celcius} °C / ${konversi.reamur} °R / ${konversi.kelvin} K`)
} else if (satuan === "R") {
  konversi = {
    celcius: suhu * 5/4,
    fahrenheit: (suhu * 9/4) + 32,
    kelvin: (suhu * 5/4) + 273.15,
  }
  console.log(`${suhu} °R = ${konversi.celcius} °C / ${konversi.fahrenheit} °F / ${konversi.kelvin} K`)
} else if (satuan === "K") {
  konversi = {
    celcius: suhu - 273.15,
    fahrenheit: 9/5 * (suhu - 273.15) + 32,
    reamur: 4/5 * (suhu - 273.15),
  }
  console.log(`${suhu} K = ${konversi.celcius} °C / ${konversi.fahrenheit} °F / ${konversi.reamur} °R`)
} else {
  console.log("Kode suhu tidak ditemukan. Konversi tidak dapat dilakukan.");
  
}