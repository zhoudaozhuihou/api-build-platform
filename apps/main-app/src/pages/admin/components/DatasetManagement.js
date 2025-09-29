import React, { useState, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Card, 
  CardContent, 
  Typography, 
  IconButton 
} from '@material-ui/core';
import { Edit, Delete, Add } from '@material-ui/icons';
import { ResponsiveDataDisplay } from '@api-build-example/shared-ui';
import DatasetManagementService from '../../../services/DatasetManagementService';

const DatasetManagement = ({ searchTerm, handleSearchChange }) => {
  const [datasets, setDatasets] = useState([]);

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        const data = await DatasetManagementService.getDatasets();
        setDatasets(data.datasets || []);
      } catch (error) {
        console.error('Failed to fetch datasets:', error);
      }
    };
    fetchDatasets();
  }, []);

  const filteredDatasets = datasets.filter(dataset =>
    dataset.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const datasetFields = [
    dataset.name.toLowerCase().includes(searchTerm.toLowerCase())
  ];

  const renderDatasetCard = (dataset) => (
    <Card key={dataset.id} sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{dataset.name}</Typography>
        <Typography variant="body2" color="text.secondary">{dataset.description}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
          <Typography variant="body2">大小: {dataset.size}</Typography>
          <Typography variant="body2">记录数: {dataset.records}</Typography>
          <Typography variant="body2">最后更新: {dataset.lastUpdated}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
          <IconButton size="small"><Edit /></IconButton>
          <IconButton size="small"><Delete /></IconButton>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField 
          label="搜索数据集" 
          variant="outlined" 
          size="small"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <Button variant="contained" startIcon={<Add />}>添加数据集</Button>
      </Box>
      <ResponsiveDataDisplay
        data={filteredDatasets}
        renderCard={renderDatasetCard}
        columns={[
          {
            field: 'name',
            headerName: '名称',
            flex: 1
          },
          {
            field: 'description',
            headerName: '描述',
            flex: 2
          },
          {
            field: 'size',
            headerName: '大小',
            flex: 1
          },
          {
            field: 'records',
            headerName: '记录数',
            flex: 1
          },
        ]}
      />
    </Box>
  );
};

export default DatasetManagement;