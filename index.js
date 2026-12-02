// konversi suhu celcius menggunakan array dan objek fahrenheit, reamur, kelvin

const celcius = 32

const konversi = {
  fahrenheit: (celcius * 9/5) + 32,
  reamur: celcius * 4/5,
  kelvin: celcius + 273.15,
}

console.log(`${celcius} °C = ${konversi.fahrenheit} °F`)
console.log(`${celcius} °C = ${konversi.reamur} °R`)
console.log(`${celcius} °C = ${konversi.kelvin} K`)