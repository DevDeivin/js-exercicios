
# Relatório do Clima da Semana

## Contexto

Uma escola tem uma estação meteorológica que mede a temperatura máxima de cada dia. A diretora quer saber como foi o calor da semana, para decidir se vale a pena comprar ventiladores para as salas.

Você foi chamado para criar o programa que gera o **relatório da semana**.

## Estrutura

Crie uma pasta chamada `relatorio-clima` com os arquivos
  - index.html
  - script.js

## Os dados

As temperaturas de segunda a domingo foram:

```js
const temperaturas = [28, 31, 25, 33, 30, 27, 36];
```

## O que você deve entregar

Crie um programa que mostre, em um único `alert`, o seguinte relatório:

```
Relatório da semana
Média da semana: 30°C
Dias acima de 30°C: 3
Maior temperatura: 36°C
```

## Requisitos

1. Crie a função `calcularMedia(temperaturas)`, que **devolve** a média das temperaturas.
2. Crie a função `contarDiasAcimaDe(temperaturas, limite)`, que **devolve** quantos dias tiveram temperatura maior que o limite.
3. Crie a função `maiorTemperatura(temperaturas)`, que **devolve** a maior temperatura da semana.

## Regras

- Use um laço **`for`** para percorrer as temperaturas.
- As funções **não** usam `alert`. Elas só calculam e devolvem.
- É proibido escrever os resultados na mão. O programa precisa **calcular**.

## Teste de aceitação

Adicione a temperatura `22` no final do array, sem mudar mais nenhuma linha. O relatório deve mostrar:

```
Média da semana: 29°C
Dias acima de 30°C: 3
Maior temperatura: 36°C
```

## Dica

A média é a **soma** dividida pela **quantidade**. Você já sabe somar (Texto 1) e já sabe descobrir a quantidade de itens de um array. 😉

## Bônus (para quem terminar antes)

1. Crie a função `menorTemperatura(temperaturas)` e mostre a menor temperatura no relatório.
2. Crie um segundo array com os dias da semana: De Segunda a Domingo
  - Mostre no relatório **qual dia** foi o mais quente: *"Dia mais quente: Sábado (36°C)"*.

> Dica: a temperatura e o dia dela estão na **mesma posição** nos dois arrays.
