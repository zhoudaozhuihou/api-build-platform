import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import { Link, useLocation, useHistory } from 'react-router-dom';
import { 
  ImportExport as ImportExportIcon,
  Category as CategoryIcon,
  MenuBook as MenuBookIcon,
  Code as CodeIcon,
  Home as HomeIcon,
  ArrowDropDown as ArrowDropDownIcon,
  AccountTree as AccountTreeIcon,
  Dashboard as DashboardIcon,
  Storage as StorageIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
} from '@material-ui/icons';
import { NAVIGATION_CONFIG, HOME_MENU_CONFIG } from '../config/navigationConfig';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
  },
  logo: {
    marginRight: theme.spacing(1),
    fontSize: '1.8rem',
  },
  title: {
    flexGrow: 1,
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    marginLeft: theme.spacing(1),
  },
  activeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  buttonText: {
    marginLeft: theme.spacing(0.5),
  },
  toolbar: {
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
  menuButton: {
    display: 'flex',
    alignItems: 'center',
  },
  menuItem: {
    minWidth: 150,
  }
}));

function Navigation() {
  const classes = useStyles();
  const location = useLocation();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = React.useState(null);
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleHomePageChange = (path) => {
    history.push(path);
    handleMenuClose();
  };

  return (
    <div className={classes.root}>
      <AppBar position="static" elevation={3}>
        <Toolbar className={classes.toolbar}>
          <Typography variant="h6" className={classes.title}>
            <ImportExportIcon className={classes.logo} />
            API 构建平台
          </Typography>
          
          <Button 
            color="inherit" 
            className={isActive('/') || isActive('/marketing') || isActive('/developer') ? classes.activeButton : ''}
            startIcon={<HomeIcon />}
            endIcon={<ArrowDropDownIcon />}
            onClick={handleMenuClick}
          >
            <span className={classes.buttonText}>首页</span>
          </Button>
          <Menu
            anchorEl={anchorEl}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            {HOME_MENU_CONFIG.map((item) => (
              <MenuItem 
                key={item.path}
                onClick={() => handleHomePageChange(item.path)}
                selected={isActive(item.path)}
                className={classes.menuItem}
              >
                {item.text}
              </MenuItem>
            ))}
          </Menu>
          
          {NAVIGATION_CONFIG.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link key={item.path} to={item.path} className={classes.link}>
                <Button 
                  color="inherit" 
                  className={isActive(item.path) ? classes.activeButton : ''}
                  startIcon={<IconComponent />}
                >
                  <span className={classes.buttonText}>{item.text}</span>
                </Button>
              </Link>
            );
          })}

        </Toolbar>
      </AppBar>
    </div>
  );
}

export default Navigation;