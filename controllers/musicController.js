const musicModel = require('../models/musicModel');

exports.getMusics = async (req, res) => {
    try {
        const musicas = await musicModel.findAll();
        res.json(musicas);
    } catch (err) {
        console.error('Erro ao buscar musica:', err);
        res.status(500).json({ error: 'Erro interno ao buscar musica' });
    }
};

exports.createMusic = async (req, res) => {
    const { nome, cantor, lancamento, link } = req.body;
    
    if (!nome || !cantor || !lancamento || !link) {
        return res.status(400).json({ error: 'Os campos nome e cantor são obrigatórios' });
    }

    try {
        const newMusic = await musicModel.create(nome, cantor, lancamento, link);
        res.status(201).json(newMusic);
    } catch (err) {
        console.error('Erro ao criar musica:', err);
        res.status(500).json({ error: 'Erro interno ao criar musica' });
    }
};

exports.updateMusic = async (req, res) => {
    const id = req.params.id;
    const { nome, cantor, lancamento, link } = req.body;

    if (!nome || !cantor || !lancamento || !link) {
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' });
    }

    try {
        const updatedMusic = await musicModel.update(id, nome, cantor, lancamento, link);

        if (!updatedMusic) {
            return res.status(404).json({ error: 'Musica não encontrada.' });
        }

        res.json(updatedMusic);
    } catch (err) {
        console.error('Erro ao atualizar musica:', err);
        res.status(500).json({ error: 'Erro interno ao atualizar musica' });
    }
};

exports.deleteMusic = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedMusic = await musicModel.delete(id);

        if (!deletedMusic) {
            return res.status(404).json({ error: 'Musica não encontrada para exclusão.' });
        }

        res.json({ message: 'Musica eliminada com sucesso!', music: deletedMusic });
    } catch (err) {
        console.error('Erro ao eliminar musica:', err);
        res.status(500).json({ error: 'Erro interno ao eliminar musica' });
    }
};