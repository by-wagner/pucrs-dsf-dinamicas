require('express');
const axios = require('axios');
const app = require("./app");

// Rota para obter todos os users

app.get('/api/users/', async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        res.json(response.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Erro ao obter usuário'});
    }
});

// Rota para obter um ‘user’ específico

app.get('/api/users/:id', async (req, res) => {
    const userId = req.params.id;

    try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        res.json(response.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Erro ao obter usuário'});
    }
})


// Iniciar o servidor

const port = 3000;
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));