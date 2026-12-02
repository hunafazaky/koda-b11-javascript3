# Flowchart

## Konversi Suhu dari Celcius ke Fahrenheit, Reamur, dan Kelvin

```mermaid

%%{init: {'flowchart': {'wrappingWidth': 400}}}%%
flowchart TB
  Start@{ shape: circle, label: Start}
  Input1@{ shape: lean-r, label: suhu}
  Input2@{ shape: lean-r, label: satuan}
  Proses1@{ shape: rect, label: konversi = null}

  CabangC@{ shape: diam, label: satuan == "C"}
  CabangF@{ shape: diam, label: satuan == "F"}
  CabangR@{ shape: diam, label: satuan == "R"}
  CabangK@{ shape: diam, label: satuan == "K"}

  ProsesC@{ shape: rect, label: "
  konversi = {
    fahrenheit: (suhu * 9/5) + 32,
    reamur: suhu * 4/5,
    kelvin: suhu + 273.15,
  }"}

  ProsesF@{ shape: rect, label: "
  konversi = {
    celcius: (suhu - 32) * 5/9,
    reamur: (suhu - 32) * 4/9,
    kelvin: (suhu - 32) + 273.15,
  }"}
  
  ProsesR@{ shape: rect, label: "
  konversi = {
    celcius: suhu * 5/4,
    fahrenheit: (suhu * 9/4) + 32,
    kelvin: (suhu * 5/4) + 273.15,
  }"}
  
  ProsesK@{ shape: rect, label: "
  konversi = {
    celcius: suhu - 273.15,
    fahrenheit: 9/5 * (suhu - 273.15) + 32,
    reamur: 4/5 * (suhu - 273.15),
  }"}

  OutputC@{ shape: lean-r, label: suhu °C = konversi.fahrenheit °F / konversi.reamur °R / konversi.kelvin K}
  OutputF@{ shape: lean-r, label: suhu °F = konversi.celcius °C / konversi.reamur °R / konversi.kelvin K}
  OutputR@{ shape: lean-r, label: suhu °R = konversi.celcius °C / konversi.fahrenheit °F / konversi.kelvin K}
  OutputK@{ shape: lean-r, label: suhu K = konversi.celcius °C / konversi.fahrenheit °F / konversi.reamur °R}
  OutputX@{ shape: lean-r, label: Kode suhu tidak ditemukan. Konversi tidak dapat dilakukan.}

  Stop@{shape: dbl-circ, label: Stop}

  Start ---> Input1
  Input1 ---> Input2
  Input2 ---> Proses1 ---> CabangC
  CabangC -- true --> ProsesC ---> OutputC ---> Stop
  CabangC -- false --> CabangF
  CabangF -- true --> ProsesF ---> OutputF ---> Stop
  CabangF -- false --> CabangR
  CabangR -- true --> ProsesR ---> OutputR ---> Stop
  CabangR -- false --> CabangK
  CabangK -- true --> ProsesK ---> OutputK ---> Stop
  CabangK -- false --> OutputX
  OutputX ---> Stop 

```
