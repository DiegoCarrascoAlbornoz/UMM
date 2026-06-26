

const db = require('../config/db');

const Game = {
 
  async getAll() {
    const [rows] = await db.query('SELECT * FROM games ORDER BY id DESC');
    return rows;
  },

  
  async getById(id) {
    const [rows] = await db.query('SELECT * FROM games WHERE id = ?', [id]);
    return rows[0];
  },

  
  async create({ title, platform, year, genre, description, image_url }) {
    const [result] = await db.query(
      `INSERT INTO games (title, platform, year, genre, description, image_url)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, platform, year, genre, description, image_url]
    );
    return result.insertId;
  },

  
  async update(id, { title, platform, year, genre, description, image_url }) {
    await db.query(
      `UPDATE games
       SET title=?, platform=?, year=?, genre=?, description=?, image_url=?
       WHERE id=?`,
      [title, platform, year, genre, description, image_url, id]
    );
  },

 
  async delete(id) {
    await db.query('DELETE FROM games WHERE id = ?', [id]);
  }
};

module.exports = Game;
