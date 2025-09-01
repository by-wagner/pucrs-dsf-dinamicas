// src/data/receita.js

export const receita = {
    nome: "Bolo de Laranja",
    porcoes: 8,
    tempoPreparo: "45 minutos",
    ingredientes: [
        {
            id: 1,
            item: "Laranja",
            quantidade: 2,
            unidade: "unidade",
            precoUnitario: 1.5
        },
        {
            id: 2,
            item: "Açúcar",
            quantidade: 2,
            unidade: "xícara",
            precoUnitario: 0.8
        },
        {
            id: 3,
            item: "Farinha de trigo",
            quantidade: 3,
            unidade: "xícara",
            precoUnitario: 0.7
        },
        {
            id: 4,
            item: "Ovos",
            quantidade: 4,
            unidade: "unidade",
            precoUnitario: 0.6
        },
        {
            id: 5,
            item: "Fermento em pó",
            quantidade: 1,
            unidade: "colher de sopa",
            precoUnitario: 0.2
        },
        {
            id: 6,
            item: "Óleo",
            quantidade: 0.5,
            unidade: "xícara",
            precoUnitario: 1.2
        }
    ],
    preparo: [
        {
            passo: 1,
            descricao: "Preaqueça o forno a 180°C."
        },
        {
            passo: 2,
            descricao: "Bata no liquidificador a laranja (com casca, sem sementes), os ovos e o óleo."
        },
        {
            passo: 3,
            descricao: "Em uma tigela, misture a farinha, o açúcar e o fermento."
        },
        {
            passo: 4,
            descricao: "Adicione a mistura do liquidificador à tigela e mexa até ficar homogêneo."
        },
        {
            passo: 5,
            descricao: "Despeje a massa em uma forma untada e enfarinhada."
        },
        {
            passo: 6,
            descricao: "Leve ao forno por cerca de 35 a 40 minutos, ou até dourar."
        }
    ]
};