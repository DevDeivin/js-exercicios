
const temperaturas = [28, 31, 25, 33, 30, 27, 36, 55, 200 ];
 
let media = 0;
let soma = 0;
let quantidadeDias = 0;
let maiorTemperatura = 0;

for (let i=  0; i < temperaturas.length; i++) {
    soma += temperaturas[i];

    if (temperaturas[i] > 30) {
        quantidadeDias += 1
    }

    if (temperaturas[i] > maiorTemperatura) {
        maiorTemperatura = temperaturas[i];
    }

}

media = soma / temperaturas.length;

alert(
    "RELATÓTIO SEMANAL\n" +
    "Media da semana: " + media + "°C\n" +
    "A quantidade de dias maior que 30°C são: " + quantidadeDias + " dias.\n" +
    "A maior temperatura registrada é " + maiorTemperatura + "°C"
);

alert(
    `
    RELATÓTIO SEMANAL
    Media da semana: ${media.toFixed(0)}°C
    A quantidade de dias maior que 30°C são: ${quantidadeDias} dias.
    A maior temperatura registrada é ${maiorTemperatura}°C
    `
);