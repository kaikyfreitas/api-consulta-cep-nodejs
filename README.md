# Microserviço de Consulta de CEP

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-4.18-lightgrey?logo=express)
![Axios](https://img.shields.io/badge/Axios-1.6-purple)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Um microserviço simples construído com Node.js e Express que funciona como um wrapper para a API pública **ViaCEP**. Ele recebe um CEP (Código de Endereçamento Postal) brasileiro e retorna as informações de endereço correspondentes em formato JSON.

## ✨ Features

-   **Endpoint Único:** Uma rota simples e intuitiva para consulta.
-   **Validação de Formato:** Valida se o CEP enviado possui 8 dígitos numéricos.
-   **Integração com API Externa:** Utiliza `axios` para consumir a API do ViaCEP de forma assíncrona.
-   **Tratamento de Erros:** Fornece respostas claras para CEPs inválidos, não encontrados ou erros de servidor.

## 📦 Instalação e Configuração

1.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd api-consulta-cep-nodejs
    npm install
    ```

2.  Nenhuma configuração de variáveis de ambiente é necessária.

## ▶️ Como Executar

```bash
npm run dev