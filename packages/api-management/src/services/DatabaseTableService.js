// 简单的DatabaseTableService占位符实现
class DatabaseTableService {
  static async getTables(connection) {
    // 模拟返回一些表格数据
    return [
      {
        name: 'users',
        description: '用户表',
        columns: [
          { name: 'id', type: 'int', primaryKey: true },
          { name: 'username', type: 'varchar', maxLength: 50 },
          { name: 'email', type: 'varchar', maxLength: 100 },
          { name: 'created_at', type: 'datetime' }
        ]
      },
      {
        name: 'orders',
        description: '订单表',
        columns: [
          { name: 'id', type: 'int', primaryKey: true },
          { name: 'user_id', type: 'int', foreignKey: 'users.id' },
          { name: 'total_amount', type: 'decimal', precision: 10, scale: 2 },
          { name: 'order_date', type: 'datetime' }
        ]
      },
      {
        name: 'products',
        description: '产品表',
        columns: [
          { name: 'id', type: 'int', primaryKey: true },
          { name: 'name', type: 'varchar', maxLength: 100 },
          { name: 'price', type: 'decimal', precision: 10, scale: 2 },
          { name: 'stock', type: 'int' }
        ]
      }
    ];
  }

  static async getTableColumns(connection, tableName) {
    const tables = await this.getTables(connection);
    const table = tables.find(t => t.name === tableName);
    return table ? table.columns : [];
  }

  static async getTableData(connection, tableName, limit = 100) {
    // 模拟返回表格数据
    const mockData = {
      users: [
        { id: 1, username: 'john_doe', email: 'john@example.com', created_at: '2024-01-01 10:00:00' },
        { id: 2, username: 'jane_smith', email: 'jane@example.com', created_at: '2024-01-02 11:00:00' },
        { id: 3, username: 'bob_wilson', email: 'bob@example.com', created_at: '2024-01-03 12:00:00' }
      ],
      orders: [
        { id: 1, user_id: 1, total_amount: 99.99, order_date: '2024-01-10 14:30:00' },
        { id: 2, user_id: 2, total_amount: 149.99, order_date: '2024-01-11 15:45:00' },
        { id: 3, user_id: 1, total_amount: 79.99, order_date: '2024-01-12 16:20:00' }
      ],
      products: [
        { id: 1, name: 'Laptop', price: 999.99, stock: 50 },
        { id: 2, name: 'Mouse', price: 29.99, stock: 200 },
        { id: 3, name: 'Keyboard', price: 79.99, stock: 150 }
      ]
    };

    return mockData[tableName] || [];
  }
}

export default DatabaseTableService;