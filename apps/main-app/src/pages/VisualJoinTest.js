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
  Grid,
  Chip
} from '@material-ui/core';
import { ArrowBack } from '@material-ui/icons';
import VisualJoinBuilder from '@/components/VisualJoinBuilder';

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

// 模拟数据集
const mockDatasets = [
  {
    id: 1,
    name: "users",
    description: "用户信息表",
    schema: {
      fields: [
        { id: 1, name: 'id', type: 'INT', description: '主键ID' },
        { id: 2, name: 'name', type: 'VARCHAR', description: '用户名称' },
        { id: 3, name: 'email', type: 'VARCHAR', description: '用户邮箱' },
        { id: 4, name: 'department_id', type: 'INT', description: '部门ID' },
      ]
    }
  },
  {
    id: 2,
    name: "orders",
    description: "订单信息表",
    schema: {
      fields: [
        { id: 1, name: 'id', type: 'INT', description: '主键ID' },
        { id: 2, name: 'user_id', type: 'INT', description: '用户ID' },
        { id: 3, name: 'product_id', type: 'INT', description: '产品ID' },
        { id: 4, name: 'quantity', type: 'INT', description: '数量' },
        { id: 5, name: 'total_amount', type: 'DECIMAL', description: '总金额' },
      ]
    }
  },
  {
    id: 3,
    name: "products",
    description: "产品信息表",
    schema: {
      fields: [
        { id: 1, name: 'id', type: 'INT', description: '主键ID' },
        { id: 2, name: 'name', type: 'VARCHAR', description: '产品名称' },
        { id: 3, name: 'price', type: 'DECIMAL', description: '产品价格' },
        { id: 4, name: 'category_id', type: 'INT', description: '分类ID' },
      ]
    }
  }
];

function VisualJoinTest() {
  const classes = useStyles();
  const [showBuilder, setShowBuilder] = useState(false);
  const [testResults, setTestResults] = useState(null);

  const handleSave = (joinConfig) => {
    console.log('保存配置:', joinConfig);
    setTestResults(joinConfig);
    setShowBuilder(false);
  };

  const handleBack = () => {
    setShowBuilder(false);
  };

  if (showBuilder) {
    return (
      <VisualJoinBuilder
        connection={{
          name: "可视化连接测试",
          type: "dataset",
          datasets: mockDatasets
        }}
        onBack={handleBack}
        onSave={handleSave}
      />
    );
  }

  return (
    <Container maxWidth="lg" className={classes.root}>
      <div className={classes.header}>
        <Typography variant="h4" gutterBottom>
          可视化连接构建器测试
        </Typography>
        <Typography variant="body1" color="textSecondary">
          测试多表join中字段连接功能是否正常工作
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
                1. 点击"开始测试"按钮进入VisualJoinBuilder
              </Typography>
              <Typography variant="body2" paragraph>
                2. 拖拽数据集到画布中
              </Typography>
              <Typography variant="body2" paragraph>
                3. 点击一个表格的字段开始连接
              </Typography>
              <Typography variant="body2" paragraph>
                4. 点击另一个表格的字段完成连接
              </Typography>
              <Typography variant="body2" paragraph>
                5. 验证连接功能是否正常工作
              </Typography>
              <Typography variant="body2" paragraph>
                6. 点击"保存配置"查看结果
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
                可用数据集
              </Typography>
              {mockDatasets.map(dataset => (
                <Box key={dataset.id} mb={2}>
                  <Typography variant="subtitle1">
                    {dataset.name} - {dataset.description}
                  </Typography>
                  <Box mt={1}>
                    {dataset.schema.fields.map(field => (
                      <Chip
                        key={field.id}
                        label={`${field.name} (${field.type})`}
                        size="small"
                        style={{ margin: '2px' }}
                        variant="outlined"
                      />
                    ))}
                  </Box>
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
              <strong>表格数量:</strong> {testResults.tables?.length || 0}
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>连接数量:</strong> {testResults.connections?.length || 0}
            </Typography>
            <Typography variant="body2" paragraph>
              <strong>生成的SQL:</strong>
            </Typography>
            <Box ml={2} p={2} bgcolor="background.paper" borderRadius={1} border={1} borderColor="divider">
              <pre style={{ margin: 0, fontSize: '12px', overflow: 'auto' }}>
                {testResults.sql || '无SQL'}
              </pre>
            </Box>
            {testResults.connections && testResults.connections.length > 0 && (
              <>
                <Typography variant="body2" paragraph style={{ marginTop: 16 }}>
                  <strong>连接配置:</strong>
                </Typography>
                <Box ml={2}>
                  {testResults.connections.map((conn, index) => (
                    <Typography key={index} variant="body2" color="textSecondary">
                      {index + 1}. {conn.sourceTableName}.{conn.sourceColumn} → {conn.targetTableName}.{conn.targetColumn} ({conn.joinType})
                    </Typography>
                  ))}
                </Box>
              </>
            )}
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

export default VisualJoinTest; 