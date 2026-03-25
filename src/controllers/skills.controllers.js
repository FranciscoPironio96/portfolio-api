import pool from '../config/db.js';

export const getAll = async (req, res) => {
    try {
        const { category } = req.query;

        const result = await pool.query(
            category
                ? 'SELECT * FROM skills WHERE category = $1 ORDER BY name ASC'
                : 'SELECT * FROM skills ORDER BY category ASC, name ASC',
            category ? [category] : []
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const create = async (req, res) => {
    try {
        const { name, category, level } = req.body;

        const existing = await pool.query(
            'SELECT * FROM skills WHERE LOWER(name) = LOWER($1)',
            [name]
        );

        if (existing.rows[0]) {
            return res.status(409).json({ error: 'Skill ya existe' });
        }

        const result = await pool.query(
            'INSERT INTO skills (name, category, level) VALUES ($1, $2, $3) RETURNING *',
            [name, category, level]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const update = async (req, res) => {
    try {
        const { name, category, level } = req.body;

        const skill = await pool.query(
            'SELECT * FROM skills WHERE id = $1',
            [req.params.id]
        );

        if (!skill.rows[0]) {
            return res.status(404).json({ error: 'Skill no encontrada' });
        }

        const result = await pool.query(
            'UPDATE skills SET name = $1, category = $2, level = $3 WHERE id = $4 RETURNING *',
            [name, category, level, req.params.id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const remove = async (req, res) => {
    try {
        const skill = await pool.query(
            'SELECT * FROM skills WHERE id = $1',
            [req.params.id]
        );

        if (!skill.rows[0]) {
            return res.status(404).json({ error: 'Skill no encontrada' });
        }

        await pool.query(
            'DELETE FROM skills WHERE id = $1',
            [req.params.id]
        );

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};