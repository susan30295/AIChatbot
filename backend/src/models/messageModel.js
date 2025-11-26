const db = require('../config/db');

class MessageModel {
  // 獲取所有訊息
  static async findAll() {
    const sqlQuery = 'SELECT * FROM public.messages ORDER BY "createTime" DESC';
    const result = await db.query(sqlQuery);
    return result.rows;
  }

  // 新增一條訊息
  static async create(conversationId, role, content) {
    const sqlQuery = `
      INSERT INTO public.messages("conversationId", role, content, "createTime")
      VALUES ($1, $2, $3, NOW())
      RETURNING *;
    `;
    const values = [conversationId, role, content];
    const result = await db.query(sqlQuery, values);
    return result.rows[0];
  }
  
}

module.exports = MessageModel;