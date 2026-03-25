import pool from "../config/db.js";

export const getAllProjects = async (req, res) => {

    try {
        const result = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM projects WHERE id = $1', [req.params.id]);
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createProject = async (req, res) => {
    try {
        const { title, description, tech_stack, live_url, repo_url, image_url, featured } = req.body;

        const result = await pool.query(
            `INSERT INTO projects (title, description, tech_stack, live_url, repo_url, image_url, featured, user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
            [title, description, tech_stack, live_url, repo_url, image_url, featured ?? false, req.user.id]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const { title, description, tech_stack, live_url, repo_url, image_url, featured } = req.body;

        const project = await pool.query(
            'SELECT * FROM projects WHERE id = $1',
            [req.params.id]
        );

        if (!project.rows[0]) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        if (project.rows[0].user_id !== req.user.id) {
            return res.status(403).json({ error: 'Sin permiso' });
        }

        const result = await pool.query(
            `UPDATE projects SET title = $1, description = $2, tech_stack = $3, live_url = $4, repo_url = $5, image_url = $6, featured = $7 WHERE id = $8 RETURNING *`,
            [title, description, tech_stack, live_url, repo_url, image_url, featured, req.params.id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const project = await pool.query(
            'SELECT * FROM projects WHERE id = $1',
            [req.params.id]
        );

        if (!project.rows[0]) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        if (project.rows[0].user_id !== req.user.id) {
            return res.status(403).json({ error: 'Sin permiso' });
        }

        await pool.query(
            'DELETE FROM projects WHERE id = $1',
            [req.params.id]
        );

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};