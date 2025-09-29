import React, { useState, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Chip, 
  IconButton 
} from '@material-ui/core';
import { Edit, Delete, Add } from '@material-ui/icons';
import GroupManagementService from '../../../services/GroupManagementService';

const GroupManagement = ({ searchTerm, handleSearchChange }) => {
  const [groups, setGroups] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const data = await GroupManagementService.getGroups();
        setGroups(data.groups || []);
      } catch (error) {
        console.error('Failed to fetch groups:', error);
      }
    };
    fetchGroups();
  }, []);

  const handleOpen = (group = null) => {
    setEditingGroup(group);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingGroup(null);
  };

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <TextField 
          label="搜索用户组" 
          variant="outlined" 
          size="small"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <Button variant="contained" startIcon={<Add />}>添加用户组</Button>
      </Box>
      <Grid container spacing={3}>
        {filteredGroups.map((group) => (
          <Grid item xs={12} sm={6} md={4} key={group.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{group.name}</Typography>
                <Typography variant="body2" color="text.secondary">{group.description}</Typography>
                <Box sx={{ display: 'flex', my: 2 }}>
                  <Typography variant="body2">成员数量: {group.memberCount}</Typography>
                </Box>
                <Box>
                  {group.permissions.map((permission) => (
                    <Chip key={permission} label={permission} size="small" sx={{ mr: 1, mb: 1 }} />
                  ))}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <IconButton size="small"><Edit /></IconButton>
                  <IconButton size="small"><Delete /></IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default GroupManagement;