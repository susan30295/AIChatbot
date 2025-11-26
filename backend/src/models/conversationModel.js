const db = require('../config/db');

class ConversationModel {
  // 獲取所有對話
  static async findAll() {
    const sqlQuery = 'SELECT * FROM public.conversations ORDER BY "updateTime", "createTime" DESC';
    const result = await db.query(sqlQuery);
    return result.rows;
  }

  // 新增一條對話
  static async create() {
    const sqlQuery = `
      INSERT INTO public.conversations("createTime")
      VALUES (NOW())
      RETURNING id;
    `;
    const result = await db.query(sqlQuery);
    return result.rows[0];
  }

  // 刪除一條對話
  static async delete(id) {
    const sqlQuery = `
      DELETE FROM public.conversations
      WHERE id = $1;
    `;
    const result = await db.query(sqlQuery, [id]);
    return result;
  }

  // 根據 ID 查詢對話
  static async findById(id) {
    const sqlQuery = 'SELECT * FROM public.conversations WHERE id = $1';
    const result = await db.query(sqlQuery, [id]);
    return result.rows[0];
  }
  // 根據 ID 查詢所有訊息
  static async findMessagesByConversation(conversationId) {
    // SQL 語句：查詢指定 conversationId 的所有訊息，並按時間排序
    const sqlQuery = `
            SELECT t1."conversationId",
                json_agg(
                    json_build_object(
                        'id', t1.id,
                        'role', t1.role,
                        'content', t1.content,
                        'createdAt', t1."createTime"
                    )
                    ORDER BY t1.id ASC
                ) AS messages
            FROM
                public.messages t1
            WHERE
                t1."conversationId" = $1 
            GROUP BY
                t1."conversationId";
        `;

    // 執行查詢，將 conversationId 作為參數 $1
    const result = await db.query(sqlQuery, [conversationId]);
    return result.rows;
  }
}

module.exports = ConversationModel;