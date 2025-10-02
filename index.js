// 1. Importar o Express
const express = require('express');

// 2. Inicializar o Express
const app = express();
const PORT = 3000;

// 3. Middleware para o Express entender JSON
app.use(express.json());

// ===================================================================
// DADOS EM MEMÓRIA (SEM BANCO DE DADOS)
// ===================================================================

// "Tabela" de Livros
const livros = [
    { id: 1, titulo: "A Arte da Guerra", autor: "Sun Tzu", categoria: "Estratégia" },
    { id: 2, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", categoria: "Fantasia" },
    { id: 3, titulo: "Duna", autor: "Frank Herbert", categoria: "Ficção Científica" },
    { id: 4, titulo: "Fundação", autor: "Isaac Asimov", categoria: "Ficção Científica" },
    { id: 5, titulo: "O Hobbit", autor: "J.R.R. Tolkien", categoria: "Fantasia" },
];

// "Tabela" de Autores (usamos 'let' porque será modificada)
let autores = [
    { id: 1, nome: "Sun Tzu", nacionalidade: "Chinês" },
    { id: 2, nome: "J.R.R. Tolkien", nacionalidade: "Britânico" },
    { id: 3, nome: "Frank Herbert", nacionalidade: "Americano" },
    { id: 4, nome: "Isaac Asimov", nacionalidade: "Russo-Americano" }
];
let proximoAutorId = 5; // Variável para simular um auto-incremento de ID

// ===================================================================
// DESAFIO 1: ENDPOINT PARA BUSCAR LIVROS POR CATEGORIA
// ===================================================================

app.get('/livros', (req, res) => {
    const { categoria } = req.query; // Pega o parâmetro da URL, ex: /livros?categoria=Fantasia

    if (categoria) {
        const livrosFiltrados = livros.filter(livro => 
            livro.categoria.toLowerCase() === categoria.toLowerCase()
        );
        return res.json(livrosFiltrados);
    }

    // Se não houver parâmetro 'categoria', retorna todos os livros
    res.json(livros);
});

// ===================================================================
// DESAFIO 2: CRUD COMPLETO PARA O RECURSO "AUTORES"
// ===================================================================

// [R]EAD - Ler todos os autores
app.get('/autores', (req, res) => {
    res.json(autores);
});

// [R]EAD - Ler um autor específico pelo ID
app.get('/autores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const autor = autores.find(a => a.id === id);

    if (!autor) {
        return res.status(404).json({ message: 'Autor não encontrado.' });
    }
    res.json(autor);
});

// [C]REATE - Criar um novo autor
app.post('/autores', (req, res) => {
    const novoAutor = {
        id: proximoAutorId++,
        nome: req.body.nome,
        nacionalidade: req.body.nacionalidade,
    };
    autores.push(novoAutor);
    res.status(201).json(novoAutor);
});

// [U]PDATE - Atualizar um autor existente
app.put('/autores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const autorIndex = autores.findIndex(a => a.id === id);

    if (autorIndex === -1) {
        return res.status(404).json({ message: 'Autor não encontrado.' });
    }

    autores[autorIndex] = {
        ...autores[autorIndex], // Mantém o ID original
        nome: req.body.nome,
        nacionalidade: req.body.nacionalidade,
    };
    
    res.json(autores[autorIndex]);
});

// [D]ELETE - Apagar um autor
app.delete('/autores/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tamanhoOriginal = autores.length;
    
    autores = autores.filter(a => a.id !== id);

    if (autores.length === tamanhoOriginal) {
        return res.status(404).json({ message: 'Autor não encontrado.' });
    }
    
    res.status(204).send(); // 204: Requisição bem-sucedida, sem conteúdo para retornar
});


// ===================================================================
// INICIAR O SERVIDOR
// ===================================================================

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log('Todos os dados estão armazenados em memória.');
});