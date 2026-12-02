# Relatório de Vendas do Mercadinho

## Contexto

O Mercadinho da Esquina anota no caderno o valor de cada venda do dia. No fim do expediente, o dono soma tudo na calculadora, e sempre erra alguma conta.

Você foi contratado para criar um programa que gere o **relatório do dia** automaticamente.

## Estrutura

Crie uma pasta chamada `vendas-mercadinho` com os arquivos
  - index.html
  - script.js

## Os dados

As vendas de hoje foram estas:

```js
const vendas = [25, 10, 42, 8, 15, 60, 15];
```

## O que você deve entregar

Crie um programa que mostre, em um único `alert`, o seguinte relatório:

```
Relatório do dia
Total vendido: R$ 175
Quantidade de vendas: 7
Vendas acima de R$ 30: 2
Maior venda: R$ 60
```

## Requisitos

1. Crie a função `calcularTotal(vendas)`, que **devolve** a soma de todas as vendas.
2. Crie a função `contarVendasAcimaDe(vendas, valor)`, que **devolve** quantas vendas foram maiores que o valor informado.
3. Crie a função `maiorVenda(vendas)`, que **devolve** o valor da maior venda.
4. A quantidade de vendas deve ser descoberta pelo próprio programa.

## Regras

- Use um laço **`for`** para percorrer as vendas.
- As funções **não** usam `alert`. Elas só calculam e devolvem o resultado. Quem mostra o relatório é o programa principal.
- É proibido escrever os resultados na mão, como `alert("Total: 175")`. O programa precisa **calcular**.

## Teste de aceitação

Adicione uma venda de `100` no final do array, **sem mudar mais nenhuma linha**. O relatório deve mostrar:

```
Total vendido: R$ 275
Quantidade de vendas: 8
Vendas acima de R$ 30: 3
Maior venda: R$ 100
```

Se o seu programa passou nesse teste, ele está pronto para o mundo real.

## Por que estamos usando essas ferramentas?

| Ferramenta | Por quê? |
| --- | --- |
| **Array** | O mercadinho não faz 7 vendas sempre. Pode fazer 7 hoje e 150 amanhã. Não dá para criar `venda1`, `venda2`, ..., `venda150`. O array guarda **todas** as vendas em uma única variável. |
| **`for`** | Precisamos fazer a mesma coisa (olhar uma venda) **para cada item** do array, sem saber quantos itens existem. O `for` repete isso automaticamente. |
| **Funções** | Cada função resolve **um problema só** e tem um nome que explica o que faz. Se o cálculo do total estiver errado, você sabe exatamente onde procurar. E a mesma função funciona para as vendas de qualquer dia. |
