# Flowchart

## Konversi Suhu dari Celcius ke Reamur, Kelvin, atau Fahrenheit

```mermaid

%%{init: {'flowchart': {'wrappingWidth': 400}}}%%
flowchart TB
  Start@{ shape: circle, label: Start}
  Input1@{ shape: lean-r, label: celcius}
  ProsesX@{ shape: rect, label: "konversi =  {<br>fahrenheit: (celcius * 9/5) + 32,<br>reamur: celcius * 4/5,<br>kelvin: celcius + 273.15<br>}"}
  Output1@{ shape: lean-r, label: "celcius °C = konversi.fahrenheit °F"}
  Output2@{ shape: lean-r, label: "celcius °C = konversi.reamur °R"}
  Output3@{ shape: lean-r, label: "celcius °C = konversi.kelvin K"}
  Stop@{shape: dbl-circ, label: Stop}

  Start ---> Input1
  Input1 ---> ProsesX
  ProsesX ---> Output1
  Output1 ---> Output2
  Output2 ---> Output3
  Output3 ---> Stop

```