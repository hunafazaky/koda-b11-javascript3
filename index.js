// konversi suhu celcius menggunakan array dan objek fahrenheit, reamur, kelvin

const suhu = 100
const satuan = "RE"

let celcius = 0
let validasi = true

if (satuan !== "C") {
  if (satuan === "R") {
    celcius = suhu * 5/4
  } else if (satuan === "F") {
    celcius = (suhu - 32) * 5/9
  } else if (satuan === "K") {
    celcius = suhu - 273.15
  } else {
    validasi = false
  }
} else {
  celcius = suhu
}

if (validasi === true) {
  const konversi = {
    reamur: celcius * 4/5,
    fahrenheit: (celcius * 9/5) + 32,
    kelvin: celcius + 273.15,
  }
  console.log(`${celcius} °C === ${konversi.fahrenheit} °F === ${konversi.reamur} °R === ${konversi.kelvin} K`)
} else {
  console.log("Kode suhu tidak ditemukan. Konversi tidak dapat dilakukan.");
}