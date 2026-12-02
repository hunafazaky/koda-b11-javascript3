# Flowchart

## Konversi Suhu

```mermaid

%%{init: {'flowchart': {'wrappingWidth': 400}}}%%
flowchart TB
  Start@{ shape: circle, label: Start}
  Input1@{ shape: lean-r, label: suhu}
  Input2@{ shape: lean-r, label: satuan}
  Proses1@{ shape: rect, label: celcius = 0} 
  Proses2@{ shape: rect, label: validasi = true}

  CabangC@{ shape: diam, label: satuan == "C"}
  CabangR@{ shape: diam, label: satuan == "R"}
  CabangF@{ shape: diam, label: satuan == "F"}
  CabangK@{ shape: diam, label: satuan == "K"}
  CabangResult@{ shape: diam, label: validasi == true}
 
  CelciusC@{ shape: rect, label: celcius = suhu}
  CelciusR@{ shape: rect, label: celcius = suhu * 5/4}
  CelciusF@{ shape: rect, label: celcius = (suhu - 32) * 5/9}
  CelciusK@{ shape: rect, label: celcius = suhu - 273.15}

  ProsesX@{ shape: rect, label: validasi = false}
  ProsesC@{ shape: rect, label: "
  konversi = {
    reamur: celcius * 4/5,
    fahrenheit: (celcius * 9/5) + 32,
    kelvin: celcius + 273.15,
  }"}

  OutputK@{ shape: lean-r, label: celcius °C === konversi.fahrenheit °F === konversi.reamur °R === konversi.kelvin K}
  OutputX@{ shape: lean-r, label: Kode suhu tidak ditemukan. Konversi tidak dapat dilakukan.}

  Stop@{shape: dbl-circ, label: Stop}

  Start ---> Input1
  Input1 ---> Input2
  Input2 ---> Proses1 ---> Proses2
  
  Proses2 ---> CabangC
  CabangC -- true --> CelciusC
  CabangC -- false --> CabangR
  CabangR -- true --> CelciusR
  CabangR -- false --> CabangF 
  CabangF -- true --> CelciusF
  CabangF -- false --> CabangK 
  CabangK -- true --> CelciusK
  CabangK -- false --> ProsesX
  ProsesX ---> CabangResult
  CelciusC ---> CabangResult
  CelciusR ---> CabangResult
  CelciusF ---> CabangResult
  CelciusK ---> CabangResult
  CabangResult -- true --> ProsesC ---> OutputK ---> Stop
  CabangResult -- false --> OutputX ---> Stop
  

```