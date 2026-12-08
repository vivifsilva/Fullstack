const usuarioModel = require('../models/usuarioModel');

const cadastrar = async (req, res) => {
    try {
        const usuario = await usuarioModel.cadastrar(req.body);
        return res.status(201).json(usuario);
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

const login = async (req, res) => {
    try {
        const usuario = await usuarioModel.login(req.body);
        if (!usuario || usuario.length === 0) {
            return res.status(404).json({ info: 'E-mail ou Senha Incorretos' });
        }
        return res.status(200).json(usuario[0]);
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

const listar = async (req, res) => {
    try {
        const usuarios = await usuarioModel.listar();
        return res.status(200).json(usuarios);
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

const buscarPorId = async (req, res) => {
    try {
        const usuario = await usuarioModel.buscarPorId(req.params.id);
        if (!usuario) {
            return res.status(404).json({ info: 'Usuário não encontrado' });
        }
        return res.status(200).json(usuario);
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

const excluir = async (req, res) => {
    try {
        await usuarioModel.excluir(req.params.id);
        return res.status(200).json({ info: 'Usuário excluído com sucesso' });
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

module.exports = {
    cadastrar,
    login,
    listar,
    buscarPorId,
    excluir
};
