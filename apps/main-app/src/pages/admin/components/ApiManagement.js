import React, { useState, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Card, 
  CardContent, 
  Typography, 
  Chip, 
  IconButton 
} from '@material-ui/core';
import { Edit, Delete, Add } from '@material-ui/icons';
import { ResponsiveDataDisplay } from '@api-build-example/shared-ui';
import ApiManagementService from '../../../services/ApiManagementService';

const ApiManagement = ({ searchTerm, handleSearchChange }) => {
  const [apis, setApis] = useState([]);

  useEffect(() => {
    const fetchApis = async () => {
      try {
        const data = await ApiManagementService.getApis();
        setApis(data.apis || []);
      } catch (error) {
        console.error('Failed to fetch APIs:', error);
      }
    };
    fetchApis();
  }, []);

  const filteredApis = apis.filter(api =>
    api.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const apiFields = [
    { field: 'name', headerName: '名称', flex: 1 },
    { field: 'description', headerName: '描述', flex: 2 },
    { field: 'status', headerName: '状态', flex: 1 },
    { field: 'version', headerName: '版本', flex: 1 },
  ];

  const renderApiCard = (api) => (
    <Card key={api.id} sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{api.name}</Typography>
        <Typography variant="body2" color="text.secondary">{api.description}</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
          <Chip label={api.status} color={api.status === 'published' ? 'success' : 'default'} size="small" />
          <Typography variant="body2">版本: {api.version}</Typography>
          <Typography variant="body2">调用次数: {api.calls}</Typography>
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
          label="搜索API" 
          variant="outlined" 
          size="small"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <Button variant="contained" startIcon={<Add />}>添加API</Button>
      </Box>
      <ResponsiveDataDisplay
        data={filteredApis}
        renderCard={renderApiCard}
        columns={[
          { field: 'name', headerName: '名称', flex: 1 },
          { field: 'description', headerName: '描述', flex: 2 },
          { field: 'status', headerName: '状态', flex: 1 },
          { field: 'version', headerName: '版本', flex: 1 },
        ]}
      />
    </Box>
  );
};

export default ApiManagement;