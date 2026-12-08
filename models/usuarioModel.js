const db = require('../config/db'); // Se o seu arquivo de conexão tiver outro caminho, me avise!
const cripto = require('../utils/cripto');

const cadastrar = async (dados) => {
    const { nome, email, senha, isAdmin = false } = dados;
    const senhaCriptografada = cripto.criptografar ? cripto.criptografar(senha) : senha;

    const [resultado] = await db.query(
        'INSERT INTO usuarios (nome, email, senha, isAdmin) VALUES (?, ?, ?, ?)',
        [nome, email, senhaCriptografada, isAdmin]
    );

    return {
        id: resultado.insertId,
        nome,
        email,
        isAdmin
    };
};

const login = async (dados) => {
    const { email, senha } = dados;
    const senhaCriptografada = cripto.criptografar ? cripto.criptografar(senha) : senha;

    const [linhas] = await db.query(
        'SELECT id, nome, email, isAdmin FROM usuarios WHERE email = ? AND senha = ?',
        [email, senhaCriptografada]
    );

    return linhas;
};

const listar = async () => {
    const [linhas] = await db.query(
        'SELECT id, nome, email, isAdmin FROM usuarios'
    );
    return linhas;
};

const buscarPorId = async (id) => {
    const [linhas] = await db.query(
        'SELECT id, nome, email, isAdmin FROM usuarios WHERE id = ?',
        [id]
    );
    return linhas[0];
};

const excluir = async (id) => {
    const [resultado] = await db.query(
        'DELETE FROM usuarios WHERE id = ?',
        [id]
    );
    return resultado;
};

module.exports = {
    cadastrar,
    login,
    listar,
    buscarPorId,
    excluir
};
