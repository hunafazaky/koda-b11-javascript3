// konversi suhu menggunakan objek

const suhu = 100
const satuan = "R"

let celcius = 0
let validasi = true

switch (satuan) {
  case "C":
    celcius = suhu
    break;
  case "R":
    celcius = suhu * 5/4
    break;
  case "F":
    celcius = (suhu - 32) * 5/9
    break;
  case "K":
    celcius = suhu - 273.15
    break;

  default:
    validasi = false
    break;
}

if (validasi === true) {
  const konversi = {
    reamur: celcius * 4/5,
    fahrenheit: (celcius * 9/5) + 32,
    kelvin: celcius + 273.15,
  }
  console.log(`${celcius} °C == ${konversi.fahrenheit} °F == ${konversi.reamur} °R == ${konversi.kelvin} K`)
} else {
  console.log("Kode suhu tidak ditemukan. Konversi tidak dapat dilakukan.");
}