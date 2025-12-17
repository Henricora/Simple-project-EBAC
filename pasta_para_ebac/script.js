const { response } = require("express");

//1. buscar o elemento do formulario da pagina para que a gente possa ter acesso aos dados
const form = document.getElementById("formulario-cadastral");

//2. adicionar um ouvinte de evento para o evento de envio do formulario
form.addEventListener("submit", (evento) => {
    //2.1 prevenir o comportamento padrao de recarregar a pagina
    evento.preventDefault();

    //2.2 capturar os dados do formulario
    const nome = evento.target.nome.value;
    const sobrenome = evento.target.sobrenome.value;
    const email = evento.target.email.value;
    const mensagem = evento.target.mensagem.value;

    //2.3 exibir os dados no console (ou enviar para um servidor)
    const dados = {
        nome: nome,
        sobrenome: sobrenome,
        email: email,
        mensagem: mensagem
    }

    //2.4 converter o objeto javascript em um JSON
    const dadosJSON = JSON.stringify(dados);

    //2.5 fazer requisicao para a api (servidor)
    fetch("https://exemplo.com/api/contato", {
        method: "POST", //especifica o metodo http como POST
        headers: {
            "Content-Type": "application/json" //especifica o tipo de conteudo como JSON
        },
        body: dadosJSON //corpo da requisicao com os dados em JSON
    })
        //converte a resposta do servidor em json
        .then(response => response.json())
        //processa os dados recebidos do servidor
        .then(data => {
            //exibe a mensagem de sucesso
            alert(data.message); //exibe a mensagem de sucesso
            //limpa o formulario
            evento.target.reset();
        })
        //retorna erro
        .catch(error => {
            console.error("Erro ao cadastrar usuario:", error);
            alert("Ocorreu um erro ao cadastrar o usuario. Por favor, tente novamente.");
        });
});