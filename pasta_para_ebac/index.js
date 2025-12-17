//constantes do express e mongoose pra fazer funcionar os npm
const express = require('express');

const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://HenriqueGomes1:070807@exemploebac.kvom7l2.mongodb.net/')
    .then(() => console.log('Consegui me conectar ao mongoDB'))
    .catch(error => console.error('Erro ao conectar ao mongoDB:', error));

const usuarioSchema = new moongoose.Schema({
    nome: String,
    sobrenome: String,
    email: String,
    serviço: String
})

const Usuario = mongoose.model('Usuarios', usuarioSchema);



//cria uma instancia do express
const app = express();

//usa o express.json() para interpretar o corpo das requisicoes como JSON
app.use(express.json());

// define o endpoint POST em "/cadastro" para cadastrar novos usuarios 
app.post('/cadastro', (req, res) => {
    //1. recebe os dados dos usuarios do corpo da requisicao
    const { nome, sobrenome, email, serviço } = req.body;
    //2. consultar o serviço (pelo email) no banco de dados para verificar se ja existe
    Usuario.findOne({ email })
        .then(usuarioExistente => {
            if (usuarioExistente) {
                //2.1 se existir, retornar um erro (status 400) para o cliente
                return res.status(400).json({ mensagem: 'serviço ja cadastrado' });
            }
            //2.2 criar um novo usuario com base nos dados recebidos
            const novoUsuario = new Usuario({ nome, sobrenome, email, serviço });
            //2.3 salva o novo usuario no banco de dados 
            novoUsuario.save()
            //2.4 retorna uma mesangem de sucesso para o cliente
            return res.status(200).json({ message: 'Solicitaçao de serviço aceita' });

        })
        .catch(error => {
            console.error('Erro ao registrar serviço:', error);
            return res.status(500).json({ mensagem: 'Erro ao registrar serviço' });
        }



        );

    app.listen(3000, () => {
        console.log(`API rodando no endereço http://localhost:${3000}`)
    });

});