require('express');
const axios = require('axios');
const app = require("./app");

// Rota para obter todos os posts
app.get('/api/posts', async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        res.json(response.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Erro ao obter post'});
    }
});

// Rota para obter um post específico
app.get('/api/posts/:id', async (req, res) => {
    const postId = req.params.id;

    try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        res.json(response.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Erro ao obter post'});
    }
});

// Rota para obter um comentário específico

app.get('/api/comments/:id', async (req, res) => {
    const Id = req.params.id;

    try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/comments/${Id}`);
        res.json(response.data);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Erro ao obter comentários'});
    }
});

// Iniciar o servidor

const port = 3000;
app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));