/**
 * 功能整合组件
 * 提供快捷操作、批量处理和工作流整合功能
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Chip,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Card,
  CardContent,
  CardActions,
  Grid,
  Tooltip,
  Badge,
  Fab,
  Snackbar
} from '@material-ui/core';
import { 
  Alert,
  SpeedDial,
  SpeedDialIcon,
  SpeedDialAction
} from '@material-ui/lab';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FileCopy as CopyIcon,
  GetApp as ExportIcon,
  Publish as ImportIcon,
  PlayArrow as ExecuteIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  Refresh as RefreshIcon,
  Settings as SettingsIcon,
  MoreVert as MoreVertIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Schedule as ScheduleIcon,
  Notifications as NotificationIcon,
  Assignment as TaskIcon,
  Group as BatchIcon,
  Speed as QuickIcon,
  AccountTree as WorkflowIcon,
  Close as CloseIcon
} from '@material-ui/icons';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    position: 'relative',
  },
  quickActionBar: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backgroundColor: theme.palette.background.paper,
    borderBottom: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(1, 2),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    flexWrap: 'wrap',
  },
  actionChip: {
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'translateY(-1px)',
      boxShadow: theme.shadows[2],
    },
  },
  batchActionPanel: {
    position: 'fixed',
    bottom: theme.spacing(2),
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1300,
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    borderRadius: theme.spacing(3),
    padding: theme.spacing(1, 2),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    boxShadow: theme.shadows[8],
    transition: 'all 0.3s ease',
  },
  workflowCard: {
    marginBottom: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(1),
    transition: 'all 0.2s ease',
    '&:hover': {
      boxShadow: theme.shadows[4],
      transform: 'translateY(-2px)',
    },
  },
  workflowStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginTop: theme.spacing(1),
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    display: 'inline-block',
  },
  speedDial: {
    position: 'fixed',
    bottom: theme.spacing(2),
    right: theme.spacing(2),
    zIndex: 1200,
  },
  taskList: {
    maxHeight: 400,
    overflow: 'auto',
  },
  progressIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginTop: theme.spacing(1),
  },
}));

// 快捷操作栏组件
export const QuickActionBar = ({ actions = [], selectedCount = 0, onAction }) => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = useState(null);
  
  const handleActionClick = (action) => {
    if (action.requiresSelection && selectedCount === 0) {
      // 显示提示
      return;
    }
    onAction?.(action);
  };
  
  return (
    <Box className={classes.quickActionBar}>
      <Typography variant="body2" color="textSecondary">
        快捷操作:
      </Typography>
      
      {actions.map((action, index) => (
        <Tooltip key={index} title={action.tooltip || action.label}>
          <Chip
            icon={action.icon}
            label={action.label}
            onClick={() => handleActionClick(action)}
            className={classes.actionChip}
            color={action.color || 'default'}
            variant={action.variant || 'outlined'}
            disabled={action.requiresSelection && selectedCount === 0}
            size="small"
          />
        </Tooltip>
      ))}
      
      {selectedCount > 0 && (
        <Chip
          icon={<BatchIcon />}
          label={`已选择 ${selectedCount} 项`}
          color="primary"
          size="small"
        />
      )}
    </Box>
  );
};

// 批量操作面板组件
export const BatchActionPanel = ({ 
  selectedCount = 0, 
  actions = [], 
  onAction, 
  onClear,
  visible = true 
}) => {
  const classes = useStyles();
  
  if (!visible || selectedCount === 0) return null;
  
  return (
    <Paper className={classes.batchActionPanel} elevation={8}>
      <Typography variant="body2" style={{ marginRight: 16 }}>
        已选择 {selectedCount} 项
      </Typography>
      
      {actions.map((action, index) => (
        <Tooltip key={index} title={action.tooltip || action.label}>
          <IconButton
            size="small"
            onClick={() => onAction?.(action)}
            style={{ color: 'white' }}
          >
            {action.icon}
          </IconButton>
        </Tooltip>
      ))}
      
      <IconButton
        size="small"
        onClick={onClear}
        style={{ color: 'white' }}
      >
        <CloseIcon />
      </IconButton>
    </Paper>
  );
};

// 工作流管理组件
export const WorkflowManager = ({ workflows = [], onWorkflowAction }) => {
  const classes = useStyles();
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return '#4caf50';
      case 'paused': return '#ff9800';
      case 'failed': return '#f44336';
      case 'completed': return '#2196f3';
      default: return '#9e9e9e';
    }
  };
  
  const getStatusLabel = (status) => {
    switch (status) {
      case 'running': return '运行中';
      case 'paused': return '已暂停';
      case 'failed': return '失败';
      case 'completed': return '已完成';
      case 'pending': return '等待中';
      default: return '未知';
    }
  };
  
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">
          工作流管理 ({workflows.length})
        </Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          color="primary"
          onClick={() => setDialogOpen(true)}
        >
          创建工作流
        </Button>
      </Box>
      
      {workflows.map((workflow) => (
        <Card key={workflow.id} className={classes.workflowCard}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Box flex={1}>
                <Typography variant="h6" gutterBottom>
                  {workflow.name}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  {workflow.description}
                </Typography>
                
                <Box className={classes.workflowStatus}>
                  <Box
                    className={classes.statusDot}
                    style={{ backgroundColor: getStatusColor(workflow.status) }}
                  />
                  <Typography variant="caption">
                    {getStatusLabel(workflow.status)}
                  </Typography>
                  
                  {workflow.progress !== undefined && (
                    <Typography variant="caption" style={{ marginLeft: 8 }}>
                      进度: {workflow.progress}%
                    </Typography>
                  )}
                </Box>
                
                {workflow.lastRun && (
                  <Typography variant="caption" color="textSecondary">
                    最后运行: {new Date(workflow.lastRun).toLocaleString()}
                  </Typography>
                )}
              </Box>
              
              <IconButton
                onClick={() => {
                  setSelectedWorkflow(workflow);
                  // 显示更多操作菜单
                }}
              >
                <MoreVertIcon />
              </IconButton>
            </Box>
          </CardContent>
          
          <CardActions>
            {workflow.status === 'running' ? (
              <Button
                size="small"
                startIcon={<PauseIcon />}
                onClick={() => onWorkflowAction?.('pause', workflow)}
              >
                暂停
              </Button>
            ) : (
              <Button
                size="small"
                startIcon={<ExecuteIcon />}
                onClick={() => onWorkflowAction?.('start', workflow)}
                color="primary"
              >
                启动
              </Button>
            )}
            
            <Button
              size="small"
              startIcon={<EditIcon />}
              onClick={() => onWorkflowAction?.('edit', workflow)}
            >
              编辑
            </Button>
            
            <Button
              size="small"
              startIcon={<StopIcon />}
              onClick={() => onWorkflowAction?.('stop', workflow)}
              disabled={workflow.status !== 'running'}
            >
              停止
            </Button>
          </CardActions>
        </Card>
      ))}
      
      {/* 创建工作流对话框 */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>创建新工作流</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              label="工作流名称"
              fullWidth
              variant="outlined"
              required
            />
            <TextField
              label="描述"
              fullWidth
              multiline
              rows={3}
              variant="outlined"
            />
            <FormControl variant="outlined" fullWidth>
              <InputLabel>触发方式</InputLabel>
              <Select label="触发方式">
                <MenuItem value="manual">手动触发</MenuItem>
                <MenuItem value="schedule">定时触发</MenuItem>
                <MenuItem value="event">事件触发</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>
            取消
          </Button>
          <Button variant="contained" color="primary">
            创建
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

// 任务队列组件
export const TaskQueue = ({ tasks = [], onTaskAction }) => {
  const classes = useStyles();
  
  const getTaskStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'primary';
      case 'running': return 'secondary';
      case 'failed': return 'error';
      case 'pending': return 'default';
      default: return 'default';
    }
  };
  
  return (
    <Paper>
      <Box p={2}>
        <Typography variant="h6" gutterBottom>
          任务队列 ({tasks.length})
        </Typography>
        
        <List className={classes.taskList}>
          {tasks.map((task, index) => (
            <React.Fragment key={task.id}>
              <ListItem>
                <ListItemIcon>
                  <TaskIcon />
                </ListItemIcon>
                <ListItemText
                  primary={task.name}
                  secondary={
                    <Box>
                      <Typography variant="caption" display="block">
                        {task.description}
                      </Typography>
                      <Box className={classes.progressIndicator}>
                        <Chip
                          label={task.status}
                          size="small"
                          color={getTaskStatusColor(task.status)}
                        />
                        {task.progress !== undefined && (
                          <Typography variant="caption">
                            {task.progress}%
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => onTaskAction?.('view', task)}
                  >
                    <MoreVertIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
              {index < tasks.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
        
        {tasks.length === 0 && (
          <Box textAlign="center" py={4}>
            <Typography variant="body2" color="textSecondary">
              暂无任务
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

// 快速操作悬浮按钮
export const QuickActionSpeedDial = ({ actions = [], onAction }) => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  
  return (
    <SpeedDial
      ariaLabel="快速操作"
      className={classes.speedDial}
      icon={<SpeedDialIcon />}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
    >
      {actions.map((action, index) => (
        <SpeedDialAction
          key={index}
          icon={action.icon}
          tooltipTitle={action.label}
          onClick={() => {
            onAction?.(action);
            setOpen(false);
          }}
        />
      ))}
    </SpeedDial>
  );
};

// 操作历史组件
export const ActionHistory = ({ history = [], onRevert }) => {
  return (
    <Paper>
      <Box p={2}>
        <Typography variant="h6" gutterBottom>
          操作历史
        </Typography>
        
        <List>
          {history.slice(0, 10).map((item, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={item.action}
                secondary={
                  <Box>
                    <Typography variant="caption" display="block">
                      {item.description}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {new Date(item.timestamp).toLocaleString()}
                    </Typography>
                  </Box>
                }
              />
              {item.revertable && (
                <ListItemSecondaryAction>
                  <Button
                    size="small"
                    onClick={() => onRevert?.(item)}
                  >
                    撤销
                  </Button>
                </ListItemSecondaryAction>
              )}
            </ListItem>
          ))}
        </List>
        
        {history.length === 0 && (
          <Box textAlign="center" py={2}>
            <Typography variant="body2" color="textSecondary">
              暂无操作历史
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

// 通知中心组件
export const NotificationCenter = ({ notifications = [], onNotificationAction }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const unreadCount = notifications.filter(n => !n.read).length;
  
  return (
    <>
      <IconButton
        onClick={(e) => setAnchorEl(e.currentTarget)}
        color="inherit"
      >
        <Badge badgeContent={unreadCount} color="error">
          <NotificationIcon />
        </Badge>
      </IconButton>
      
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        PaperProps={{
          style: {
            maxHeight: 400,
            width: 350,
          },
        }}
      >
        <Box p={2}>
          <Typography variant="h6" gutterBottom>
            通知中心
          </Typography>
        </Box>
        
        {notifications.length === 0 ? (
          <MenuItem>
            <Typography variant="body2" color="textSecondary">
              暂无通知
            </Typography>
          </MenuItem>
        ) : (
          notifications.slice(0, 5).map((notification) => (
            <MenuItem
              key={notification.id}
              onClick={() => onNotificationAction?.('read', notification)}
              style={{
                backgroundColor: notification.read ? 'transparent' : 'rgba(25, 118, 210, 0.08)',
                whiteSpace: 'normal',
                alignItems: 'flex-start',
                padding: '12px 16px',
              }}
            >
              <Box>
                <Typography variant="body2" style={{ fontWeight: notification.read ? 400 : 600 }}>
                  {notification.title}
                </Typography>
                <Typography variant="caption" color="textSecondary" display="block">
                  {notification.message}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {new Date(notification.timestamp).toLocaleString()}
                </Typography>
              </Box>
            </MenuItem>
          ))
        )}
        
        {notifications.length > 5 && (
          <MenuItem onClick={() => onNotificationAction?.('viewAll')}>
            <Typography variant="body2" color="primary">
              查看全部通知
            </Typography>
          </MenuItem>
        )}
      </Menu>
    </>
  );
};

export default {
  QuickActionBar,
  BatchActionPanel,
  WorkflowManager,
  TaskQueue,
  QuickActionSpeedDial,
  ActionHistory,
  NotificationCenter
};