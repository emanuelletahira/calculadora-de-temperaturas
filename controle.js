const temperaturas = [35, 19, 25, 29, 10,]

function calculoTemperatura(a){
  let soma = 0;
    let i = 0;

    while (i < a.length) {
        soma += a[i];
        i++;
    }

    return soma / a.length;
}

function verificarGraus(a) {
    if (a < 15) {
        return "Frio";
      } else if (a >= 15 && a <= 25) {
        return "Agradável";
       } else {
        return "Quente";
}
 }
 function verAcimaDe25(a) {
    let contador = 0;
    let i = 0;

    while (i < a.length) {
        if (a[i] > 25) {
            contador++;
        }
        i++;
    }

    return contador;
}
const media = calculoTemperatura(temperaturas)
const situacao = verificarGraus(media)
const acimaDe25 = verAcimaDe25(temperaturas);
console.log(media)
console.log(situacao)+
console.log("Existem", acimaDe25, "temperaturas acima de 25°C")
