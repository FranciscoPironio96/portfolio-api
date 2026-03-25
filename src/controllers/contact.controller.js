import pool from '../config/db.js';

export const create = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Nombre, email y mensaje son requeridos' });
        }

        const result = await pool.query(
            'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING *',
            [name, email, message]
        );

        res.status(201).json({ message: 'Mensaje enviado correctamente', contact: result.rows[0] });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};