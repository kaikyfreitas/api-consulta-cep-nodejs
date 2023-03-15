const express = require('express');
const axios = require('axios');

const app = express();
// Usaremos uma nova porta para evitar conflitos
const PORT = 3001; 

app.use(express.json());

// --- Rota Principal ---
app.get('/', (req, res) => {
    res.send('API de Consulta de CEP. Use a rota /cep/:cep para consultar.');
});

// --- Rota de Consulta de CEP ---
app.get('/cep/:cep', async (req, res) => {
    try {
        // Extrai o CEP dos parâmetros da URL
        const { cep } = req.params;

        // Remove caracteres não numéricos e valida o formato
        const cepFormatado = cep.replace(/\D/g, '');
        if (cepFormatado.length !== 8) {
            return res.status(400).json({ error: 'Formato de CEP inválido. Use 8 dígitos numéricos.' });
        }

        // Faz a requisição para a API ViaCEP
        const url = `https://viacep.com.br/ws/${cepFormatado}/json/`;
        const response = await axios.get(url);

        // A API ViaCEP retorna um { "erro": true } para CEPs que não existem
        if (response.data.erro) {
            return res.status(404).json({ error: 'CEP não encontrado.' });
        }

        // Retorna os dados do endereço se o CEP for válido
        res.json(response.data);

    } catch (error) {
        // Captura erros de rede ou outros problemas com a requisição
        console.error("Erro ao consultar o ViaCEP:", error.message);
        res.status(500).json({ error: 'Erro interno ao consultar o serviço de CEP.' });
    }
});


app.listen(PORT, () => {
    console.log(`✅ Servidor de consulta de CEP rodando em http://localhost:${PORT}`);
});