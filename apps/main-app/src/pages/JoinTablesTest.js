import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Paper,
  Typography,
  Button,
  Container,
  Box,
  Card,
  CardContent,
  CardActions,
  Grid
} from '@material-ui/core';
import { ArrowBack } from '@material-ui/icons';
import JoinTablesBuilder from '@/components/JoinTablesBuilder';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(3),
  },
  header: {
    marginBottom: theme.spacing(3),
  },
  testCard: {
    marginBottom: theme.spacing(2),
  },
  resultCard: {
    marginTop: theme.spacing(2),
    backgroundColor: theme.palette.grey[50],
  },
}));

// 模拟数据库连接
const mockConnection = {
  name: "测试数据库",
  type: "mysql",
  host: "localhost",
  port: 3306,
  database: "test_db"
};

// 模拟表格数据
const mockTables = [
  {
    id: 1,
    name: 'users',
    description: '用户信息表',
    columns: [
      { id: 1, name: 'id', type: 'INT', description: '主键ID' },
      { id: 2, name: 'name', type: 'VARCHAR', description: '用户名称' },
      { id: 3, name: 'email', type: 'VARCHAR', description: '用户邮箱' },
      { id: 4, name: 'department_id', type: 'INT', description: '部门ID' },
    ]
  },
  {
    id: 2,
    name: 'orders',
    description: '订单信息表',
    columns: [
      { id: 1, name: 'id', type: 'INT', description: '主键ID' },
      { id: 2, name: 'user_id', type: 'INT', description: '用户ID' },
      { id: 3, name: 'product_id', type: 'INT', description: '产品ID' },
      { id: 4, name: 'quantity', type: 'INT', description: '数量' },
      { id: 5, name: 'total_amount', type: 'DECIMAL', description: '总金额' },
    ]
  },
  {
    id: 3,
    name: 'products',
    description: '产品信息表',
    columns: [
      { id: 1, name: 'id', type: 'INT', description: '主键ID' },
      { id: 2, name: 'name', type: 'VARCHAR', description: '产品名称' },
      { id: 3, name: 'price', type: 'DECIMAL', description: '产品价格' },
      { id: 4, name: 'category_id', type: 'INT', description: '分类ID' },
    ]
  }
];

function JoinTablesTest() {
  const classes = useStyles();
  const [showBuilder, setShowBuilder] = useState(false);
  const [testResults, setTestResults] = useState(null);

  const handleConfigure = (selectedTables, mainTable, joins) => {
    console.log('配置结果:', { selectedTables, mainTable, joins });
    setTestResults({ selectedTables, mainTable, joins });
    setShowBuilder(false);
  };

  const handleBack = () => {
    setShowBuilder(false);
  };

  const toggleJoinMode = () => {
    setShowBuilder(false);
  };

  if (showBuilder) {
    return (
      <JoinTablesBuilder
        onConfigure={handleConfigure}
        onBack={handleBack}
        toggleJoinMode={toggleJoinMode}
        connection={mockConnection}
      />
    );
  }

  return (
    <Container maxWidth="lg" className={classes.root}>
      <div className={classes.header}>
        <Typography variant="h4" gutterBottom>
          多表Join字段选择测试
        </Typography>
        <Typography variant="body1" color="textSecondary">
          测试多表join中字段选择功能是否正常工作
        </Typography>
      </div>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card className={classes.testCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                测试说明
              </Typography>
              <Typography variant="body2" paragraph>
                1. 点击"开始测试"按钮进入JoinTablesBuilder
              </Typography>
              <Typography variant="body2" paragraph>
                2. 选择至少两个表格（建议选择users和orders）
              </Typography>
              <Typography variant="body2" paragraph>
                3. 在连接配置中选择字段进行连接
              </Typography>
              <Typography variant="body2" paragraph>
                4. 验证字段选择是否正常工作
              </Typography>
              <Typography variant="body2" paragraph>
                5. 点击"下一步"查看配置结果
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                variant="contained"
                color="primary"
                onClick={() => setShowBuilder(true)}
              >
                开始测试
              </Button>
            </CardActions>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className={classes.testCard}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                可用表格
              </Typography>
              {mockTables.map(table => (
                <Box key={table.id} mb={2}>
                  <Typography variant="subtitle1">
                    {table.name} - {table.description}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    字段: {table.columns.map(col => `${col.name}(${col.type})`).join(', ')}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {testResults && (
        <Card className={classes.resultCard}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              测试结果
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>选择的表格:</strong> {testResults.selectedTables.map(t => t.name).join(', ')}
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>主表:</strong> {testResults.mainTable.name}
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>连接配置:</strong>
            </Typography>
            <Box ml={2}>
              {testResults.joins.map((join, index) => {
                const mainTable = testResults.selectedTables.find(t => t.id === join.mainTableId);
                const joinTable = testResults.selectedTables.find(t => t.id === join.joinTableId);
                const mainColumn = mainTable?.columns.find(c => c.id === join.mainTableColumn);
                const joinColumn = joinTable?.columns.find(c => c.id === join.joinTableColumn);
                
                return (
                  <Typography key={index} variant="body2" color="textSecondary">
                    {index + 1}. {mainTable?.name}.{mainColumn?.name} = {joinTable?.name}.{joinColumn?.name} ({join.joinType})
                  </Typography>
                );
              })}
            </Box>
          </CardContent>
        </Card>
      )}

      <Box mt={3}>
        <Button
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={() => window.history.back()}
        >
          返回
        </Button>
      </Box>
    </Container>
  );
}

export default JoinTablesTest; 